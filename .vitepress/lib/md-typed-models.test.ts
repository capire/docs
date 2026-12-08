import { describe, it, mock } from 'node:test'
import assert from 'node:assert/strict'
import childProcess from 'node:child_process'
import { syncBuiltinESMExports } from 'node:module'
import { existsSync, mkdirSync, mkdtempSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import type { MarkdownRenderer } from 'vitepress'
import { install, resolveTypedModelPath } from './md-typed-models.ts'

function fixture(run: (root: string) => void) {
  const cwd = process.cwd()
  const root = realpathSync(mkdtempSync(join(tmpdir(), 'typed-models-')))
  try {
    process.chdir(root)
    mkdirSync(join(root, 'docs'))
    mkdirSync(join(root, 'models'))
    run(root)
  } finally {
    process.chdir(cwd)
    mock.restoreAll()
    syncBuiltinESMExports()
    rmSync(root, { recursive: true, force: true })
  }
}

function render(root: string, typedModels: unknown, realPath?: string) {
  const md = {
    renderer: { rules: { fence: (tokens: { content: string }[], idx: number) => tokens[idx].content } }
  } as unknown as MarkdownRenderer
  install(md)
  return md.renderer.rules.fence!([{ content: '%typedModels:model:resolved%' }] as any, 0, {} as any, {
    path: join(root, 'docs', 'page.md'), realPath, frontmatter: { typedModels }
  }, md)
}

describe('typedModels path validation', () => {
  it('delegates to the original renderer when the environment has no frontmatter', () => {
    const fence = mock.fn((..._args: unknown[]) => 'rendered')
    const md = { renderer: { rules: { fence } } } as unknown as MarkdownRenderer
    install(md)
    for (const env of [undefined, {}]) {
      assert.equal(md.renderer.rules.fence!([], 0, {} as any, env, md.renderer), 'rendered')
      assert.equal(fence.mock.calls.at(-1)!.arguments[3], env)
    }
  })

  it('accepts relative directories and existing embedded-site references', () => fixture(root => {
    const models = join(root, '@external', 'tools', 'assets', 'bookshop')
    mkdirSync(models, { recursive: true })
    assert.equal(resolveTypedModelPath(join(root, 'docs'), '../models'), join(root, 'models'))
    assert.equal(resolveTypedModelPath(join(root, 'releases', '2024'), '../../@external/tools/assets/bookshop'), models)
  }))

  it('rejects command substitution in an existing PR-controlled directory before invoking a process', () => fixture(root => {
    const path = '$(touch injected)'
    mkdirSync(join(root, 'docs', path))
    const exec = mock.method(childProcess, 'execSync', () => { throw new Error('Unexpected shell invocation') })
    const execFile = mock.method(childProcess, 'execFileSync', () => { throw new Error('Unexpected process invocation') })
    syncBuiltinESMExports()
    assert.throws(() => render(root, { model: path }), /Invalid typedModels path/)
    assert.equal(exec.mock.callCount(), 0)
    assert.equal(execFile.mock.callCount(), 0)
    assert.equal(existsSync(join(root, 'docs', 'injected')), false)
  }))

  it('rejects shell syntax, absolute paths, empty paths and non-string values', () => fixture(root => {
    for (const path of ['$(id)', '`id`', 'models;id', 'models&', 'models|id', 'models\n', 'models name', 'models\\name', '/models', '', null, 42, {}, []]) {
      assert.throws(() => resolveTypedModelPath(root, path), /Invalid typedModels path/)
    }
  }))

  it('rejects traversal outside the site, including sibling paths with the same prefix', () => fixture(root => {
    assert.throws(() => resolveTypedModelPath(root, '../models'), /must stay inside the site tree/)
    assert.throws(() => resolveTypedModelPath(root, '../' + root.split('/').pop() + '-other'), /must stay inside the site tree/)
  }))

  it('rejects symlinks pointing outside the site', () => fixture(root => {
    symlinkSync(join(root, '..'), join(root, 'docs', 'outside'), 'dir')
    assert.throws(() => resolveTypedModelPath(join(root, 'docs'), 'outside'), /must stay inside the site tree/)
  }))

  it('rejects missing paths and files', () => fixture(root => {
    writeFileSync(join(root, 'model.cds'), 'entity Books { key ID: Integer; }')
    assert.throws(() => resolveTypedModelPath(root, 'missing'), /does not exist/)
    assert.throws(() => resolveTypedModelPath(root, 'model.cds'), /must be a directory/)
  }))

  it('rejects malformed frontmatter maps', () => fixture(root => {
    for (const value of [null, false, 'models', []]) {
      assert.throws(() => render(root, value), /must be a map/)
    }
  }))

  it('validates all entries before invoking cds-typer', () => fixture(root => {
    const execFile = mock.method(childProcess, 'execFileSync', () => { throw new Error('Unexpected process invocation') })
    syncBuiltinESMExports()
    assert.throws(() => render(root, { model: '../models', bad: '$(id)' }), /Invalid typedModels path/)
    assert.equal(execFile.mock.callCount(), 0)
  }))
})

describe('cds-typer invocation', () => {
  it('passes separate arguments without a shell and replaces the model placeholder', () => fixture(root => {
    const execFile = mock.method(childProcess, 'execFileSync', () => Buffer.from(''))
    syncBuiltinESMExports()
    assert.equal(render(root, { model: '../models' }), './models/@cds-models/*')
    assert.equal(execFile.mock.callCount(), 1)
    assert.deepEqual(execFile.mock.calls[0].arguments, [
      'npm', ['exec', '--prefix', join(root, 'models'), '--', 'cds-typer', '*', '--outputDirectory', '@cds-models'],
      { cwd: join(root, 'models'), shell: false }
    ])
  }))

  it('uses realPath for rewritten pages and skips already generated models', () => fixture(root => {
    mkdirSync(join(root, 'models', '@cds-models'))
    const execFile = mock.method(childProcess, 'execFileSync', () => { throw new Error('Unexpected process invocation') })
    syncBuiltinESMExports()
    assert.equal(render(root, { model: './models' }, join(root, 'page.md')), './models/@cds-models/*')
    assert.equal(execFile.mock.callCount(), 0)
  }))
})
