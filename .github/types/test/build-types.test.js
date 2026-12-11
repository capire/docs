// Tests build-only generation order and a clean dev/partial build without type pages.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { build, createServer } from 'vitepress'
import { Parser } from 'htmlparser2'
import { isTypeBuild, prepareTypeReferences } from '../generate/build-types.js'

function editLinks(html) {
    const hrefs = []
    new Parser({ onopentag(name, attrs) {
        if (name === 'a' && attrs.class?.split(/\s+/).includes('edit-link-button')) hrefs.push(attrs.href)
    } }).end(html)
    return hrefs
}

test('production preparation generates, while dev and preview do not', async () => {
    const calls = []
    const options = {
        generate: async () => calls.push('generate'),
    }
    await prepareTypeReferences({ ...options, nodeEnv: 'development', args: [] })
    await prepareTypeReferences({ ...options, nodeEnv: 'production', args: ['dev', '.'] })
    await prepareTypeReferences({ ...options, nodeEnv: 'production', args: ['preview', '.'] })
    assert.deepEqual(calls, [])
    assert(isTypeBuild('production', ['build', '.']))
    await prepareTypeReferences({ ...options, nodeEnv: 'production', args: ['build', '.'] })
    assert.deepEqual(calls, ['generate'])
})

async function fixture(t, config) {
    const root = await fs.mkdtemp(path.join(process.env.TYPES_TEST_TMPDIR ?? os.tmpdir(), 'build-time-types-'))
    t.after(() => fs.rm(root, { recursive: true, force: true }))
    await fs.mkdir(path.join(root, '.vitepress'))
    await fs.cp(new URL(`./fixtures/${config}`, import.meta.url), path.join(root, '.vitepress/config.mjs'))
    await fs.symlink(fileURLToPath(new URL('../generate', import.meta.url)), path.join(root, '.vitepress/generate'), 'dir')
    await fs.symlink(fileURLToPath(new URL('../../../.vitepress/lib', import.meta.url)), path.join(root, '.vitepress/lib'), 'dir')
    await fs.symlink(fileURLToPath(new URL('../../../.vitepress/theme/components', import.meta.url)), path.join(root, '.vitepress/components'), 'dir')
    await fs.symlink(fileURLToPath(new URL('../', import.meta.resolve('vue/package.json'))), path.join(root, 'node_modules'), 'dir')
    return root
}

test('generated pages are discovered in the same VitePress build', async t => {
    const root = await fixture(t, 'generated.config.mjs')
    await fs.writeFile(path.join(root, 'index.md'), '# Guide\n\n[Types](/node.js/types/Generated)\n\n*Configured renderer*\n')
    await build(root)
    const generated = await fs.readFile(path.join(root, '.vitepress/dist/node.js/types/Generated.html'), 'utf8')
    const guide = await fs.readFile(path.join(root, '.vitepress/dist/index.html'), 'utf8')
    assert(generated.includes('Generated reference'))
    assert.deepEqual(editLinks(generated), [])
    assert(guide.includes('data-configured="true"'))
    assert.deepEqual(editLinks(guide), ['https://example.org/edit/index.md'])
})

test('dev compiles and partial builds render the TS component with no generated targets', async t => {
    const root = await fixture(t, 'missing.config.mjs')
    const missing = '/node.js/types/DefinitelyMissing'
    await fs.cp(new URL('./fixtures/missing.md', import.meta.url), path.join(root, 'index.md'))
    const previous = process.env.NODE_ENV
    t.after(() => { if (previous === undefined) delete process.env.NODE_ENV; else process.env.NODE_ENV = previous })
    process.env.NODE_ENV = 'development'
    const server = await createServer(root, { port: 0 })
    try {
        await server.listen()
        await server.ssrLoadModule(path.join(root, 'index.md'))
    } finally { await server.close() }
    await build(root)
    const html = await fs.readFile(path.join(root, '.vitepress/dist/index.html'), 'utf8')
    assert(html.includes('aria-disabled="true"'))
    assert(!html.includes(`href="${missing}"`))
    await assert.rejects(fs.access(path.join(root, 'node.js/types')))
})
