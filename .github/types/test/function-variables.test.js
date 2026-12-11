// Tests function-variable presentation without changing source declarations or references.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

test('function-valued variables render as functions without altering declarations', async t => {
    const directory = await fs.mkdtemp(path.join(process.env.TYPES_TEST_TMPDIR ?? os.tmpdir(), 'function-variable-display-'))
    t.after(() => fs.rm(directory, { recursive: true, force: true }))
    const source = path.join(directory, 'fixture.ts')
    const fixture = new URL('./fixtures/function-variables.ts', import.meta.url)
    const code = await fs.readFile(fixture, 'utf8')
    await fs.cp(fixture, source)
    const tsconfig = path.join(directory, 'tsconfig.json')
    await fs.writeFile(tsconfig, JSON.stringify({ files: [source], compilerOptions: { target: 'esnext', skipLibCheck: true } }))
    const configURL = new URL('../typedoc.json', import.meta.url)
    const config = JSON.parse(await fs.readFile(configURL, 'utf8'))
    const out = path.join(directory, 'out')
    const options = path.join(directory, 'typedoc.json')
    await fs.writeFile(options, JSON.stringify({
        ...config, tsconfig, basePath: directory, entryPoints: [source], out,
        plugin: config.plugin.map(name => name.startsWith('.') ? fileURLToPath(new URL(name, configURL)) : name),
    }))
    await promisify(execFile)(process.execPath, [
        fileURLToPath(new URL('./bin/typedoc', import.meta.resolve('typedoc/package.json'))), '--options', options,
    ])
    assert.equal(await fs.readFile(source, 'utf8'), code)
    for (const name of ['generic', 'lambda', 'arrow', 'expression', 'overloaded']) {
        const markdown = await fs.readFile(path.join(out, `Function.${name}.md`), 'utf8')
        assert.match(markdown, new RegExp(`function ${name}(?:<|\\()`))
        assert(!markdown.includes(`const ${name}:`))
    }
    const generic = await fs.readFile(path.join(out, 'Function.generic.md'), 'utf8')
    assert(generic.includes('T extends'))
    assert(generic.includes('readonly T[]'))
    assert(generic.includes('limit?: number'))
    assert(generic.includes('...extra: string[]'))
    assert(generic.includes('Promise<T[]>'))
    assert(generic.includes('Callable documentation.'))
    const overloads = await fs.readFile(path.join(out, 'Function.overloaded.md'), 'utf8')
    assert.match(overloads, /function overloaded\(value: string\): string/)
    assert.match(overloads, /function overloaded\(value: number\): number/)
    for (const name of ['withProperties', 'constructor', 'count', 'aliased']) {
        await fs.access(path.join(out, `Variable.${name}.md`))
    }
    const references = await fs.readFile(path.join(out, 'Function.usesLambda.md'), 'utf8')
    assert(references.includes('Function.lambda.md'))
})
