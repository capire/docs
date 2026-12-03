// Tests detection of stale generation inputs and manually changed Markdown.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { checkGeneratedState, writeGeneratedState } from './generated-state.js'

async function fixture(t) {
    const root = await fs.mkdtemp(path.join(process.env.TYPES_TEST_TMPDIR ?? os.tmpdir(), 'generated-type-state-'))
    t.after(() => fs.rm(root, { recursive: true, force: true }))
    await fs.mkdir(path.join(root, '.github/types/transform'), { recursive: true })
    await fs.mkdir(path.join(root, 'nodejs/types'), { recursive: true })
    await fs.writeFile(path.join(root, '.github/types/package.json'), JSON.stringify({ dependencies: { '@cap-js/cds-types': '0.20.0' } }))
    await fs.writeFile(path.join(root, '.github/types/package-lock.json'), JSON.stringify({ packages: { 'node_modules/@cap-js/cds-types': { version: '0.20.0' } } }))
    await fs.writeFile(path.join(root, 'package-lock.json'), JSON.stringify({ packages: {
        'node_modules/typedoc': { version: '1.0.0', dependencies: { helper: '1.0.0' } },
        'node_modules/typedoc-plugin-markdown': { version: '1.0.0', peerDependencies: { typedoc: '*' } },
        'node_modules/typescript': { version: '1.0.0' },
        'node_modules/helper': { version: '1.0.0' },
        'node_modules/unrelated': { version: '1.0.0' },
    } }))
    await fs.writeFile(path.join(root, '.github/types/transform/function-variables.js'), '// transformation\n')
    await fs.writeFile(path.join(root, 'nodejs/types/Function.serve.md'), '# Function: serve\n')
    return root
}

test('manifest records source versions; freshness checking does not need installed sources', async t => {
    const root = await fixture(t)
    await assert.rejects(checkGeneratedState(root), /manifest is missing/)
    await writeGeneratedState(root)
    await checkGeneratedState(root)
    const manifest = JSON.parse(await fs.readFile(path.join(root, 'nodejs/types/.generated.json'), 'utf8'))
    assert.deepEqual(manifest.sourceVersions, { '@cap-js/cds-types': '0.20.0' })
    await fs.mkdir(path.join(root, '.github/types/node_modules'), { recursive: true })
    await fs.writeFile(path.join(root, '.github/types/node_modules/source.js'), 'ignored source')
    await checkGeneratedState(root)
})

test('a source upgrade requires a matching lockfile and regenerated output', async t => {
    const root = await fixture(t)
    await writeGeneratedState(root)
    await fs.writeFile(path.join(root, '.github/types/package.json'), JSON.stringify({ dependencies: { '@cap-js/cds-types': '0.21.0' } }))
    await assert.rejects(checkGeneratedState(root), /version\/lockfile mismatch/)
    await fs.writeFile(path.join(root, '.github/types/package-lock.json'), JSON.stringify({ packages: { 'node_modules/@cap-js/cds-types': { version: '0.21.0' } } }))
    await assert.rejects(checkGeneratedState(root), /are stale/)
    await writeGeneratedState(root)
    await checkGeneratedState(root)
})

test('generator and toolchain changes require regeneration', async t => {
    const root = await fixture(t)
    await writeGeneratedState(root)
    await fs.appendFile(path.join(root, '.github/types/transform/function-variables.js'), '\n')
    await assert.rejects(checkGeneratedState(root), /are stale/)
    await writeGeneratedState(root)
    for (const name of ['typedoc', 'helper']) {
        const file = path.join(root, 'package-lock.json')
        const lock = JSON.parse(await fs.readFile(file, 'utf8'))
        lock.packages[`node_modules/${name}`].version = '2.0.0'
        await fs.writeFile(file, JSON.stringify(lock))
        await assert.rejects(checkGeneratedState(root), /are stale/)
        await writeGeneratedState(root)
    }
    await checkGeneratedState(root)
})

test('unrelated dependency updates and checker comments do not require regeneration', async t => {
    const root = await fixture(t)
    await writeGeneratedState(root)
    const lockfile = path.join(root, 'package-lock.json')
    const lock = JSON.parse(await fs.readFile(lockfile, 'utf8'))
    lock.packages['node_modules/unrelated'].version = '2.0.0'
    await fs.writeFile(lockfile, JSON.stringify(lock, null, 2))
    await fs.mkdir(path.join(root, '.github/types/check'))
    await fs.writeFile(path.join(root, '.github/types/check/check-links.js'), '// changed checker\n')
    await checkGeneratedState(root)
})

test('manual Markdown changes, additions, and deletions are detected', async t => {
    const root = await fixture(t)
    await writeGeneratedState(root)
    const file = path.join(root, 'nodejs/types/Function.serve.md')
    await fs.appendFile(file, 'manual edit\n')
    await assert.rejects(checkGeneratedState(root), /without regeneration/)
    await writeGeneratedState(root)
    const extra = path.join(root, 'nodejs/types/Function.other.md')
    await fs.writeFile(extra, '# other\n')
    await assert.rejects(checkGeneratedState(root), /without regeneration/)
    await writeGeneratedState(root)
    await fs.unlink(extra)
    await assert.rejects(checkGeneratedState(root), /without regeneration/)
    await fs.unlink(file)
    await assert.rejects(checkGeneratedState(root), /No generated type references/)
})
