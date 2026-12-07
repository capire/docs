// Tests build-only generation order and a clean dev/partial build without type pages.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { build, createServer } from 'vitepress'
import { withTypeReferences } from './build-types.js'

test('dev defers native type-link checks; build generates before validation', async () => {
    const calls = []
    const original = { ignoreDeadLinks: [/^\/internal\//] }
    const resolve = withTypeReferences(original, {
        root: '/fixture',
        generate: async () => calls.push('generate'),
        validate: async (root, _directory, options) => {
            assert.equal(root, '/fixture')
            assert.equal(options.requireGenerated, true)
            calls.push('validate')
        },
    })
    const dev = await resolve({ command: 'serve' })
    assert.deepEqual(calls, [])
    assert(dev.ignoreDeadLinks.some(rule => typeof rule === 'function' && rule('/nodejs/types/missing')))
    assert(!dev.ignoreDeadLinks.some(rule => typeof rule === 'function' && rule('/guides/missing')))
    const production = await resolve({ command: 'build' })
    assert.equal(production.ignoreDeadLinks, original.ignoreDeadLinks)
    const page = { relativePath: 'nodejs/types/Generated.md', frontmatter: {} }
    await production.transformPageData(page, {})
    assert.equal(page.frontmatter.editLink, false)
    assert.deepEqual(calls, ['generate', 'validate'])
})

async function fixture(t) {
    const root = await fs.mkdtemp(path.join(process.env.TYPES_TEST_TMPDIR ?? os.tmpdir(), 'build-time-types-'))
    t.after(() => fs.rm(root, { recursive: true, force: true }))
    await fs.mkdir(path.join(root, '.vitepress'))
    await fs.symlink(fileURLToPath(new URL('../', import.meta.resolve('vue/package.json'))), path.join(root, 'node_modules'), 'dir')
    return root
}

test('generated pages are discovered in the same VitePress build', async t => {
    const root = await fixture(t)
    const helper = fileURLToPath(new URL('build-types.js', import.meta.url))
    await fs.writeFile(path.join(root, '.vitepress/config.mjs'), `
import { withTypeReferences } from ${JSON.stringify(helper)};
import fs from 'node:fs/promises';
export default withTypeReferences({
  themeConfig: { editLink: { pattern: 'https://example.org/edit/:path' } },
  markdown: { config: md => { md.renderer.rules.em_open = () => '<em data-configured="true">' } }
}, {
  root: ${JSON.stringify(root)},
  generate: async () => {
    await fs.mkdir(${JSON.stringify(path.join(root, 'nodejs/types'))}, { recursive: true });
    await fs.writeFile(${JSON.stringify(path.join(root, 'nodejs/types/Generated.md'))}, '# Generated reference');
  }
});
`)
    await fs.writeFile(path.join(root, 'index.md'), '# Guide\n\n[Types](/nodejs/types/Generated)\n\n*Configured renderer*\n')
    await build(root)
    const generated = await fs.readFile(path.join(root, '.vitepress/dist/nodejs/types/Generated.html'), 'utf8')
    const guide = await fs.readFile(path.join(root, '.vitepress/dist/index.html'), 'utf8')
    assert(generated.includes('Generated reference'))
    assert(!generated.includes('https://example.org/edit/'))
    assert(guide.includes('data-configured="true"'))
    assert(guide.includes('https://example.org/edit/index.md'))
})

test('dev compiles and partial builds render the TS component with no generated targets', async t => {
    const root = await fixture(t)
    const helper = fileURLToPath(new URL('build-types.js', import.meta.url))
    const component = fileURLToPath(new URL('../../../.vitepress/theme/components/TypeScriptReference.vue', import.meta.url))
    const missing = `/nodejs/types/DefinitelyMissing-${path.basename(root)}`
    await fs.writeFile(path.join(root, '.vitepress/config.mjs'), `
import { withTypeReferences } from ${JSON.stringify(helper)};
export default withTypeReferences({}, { generate: async () => {}, validate: async () => {} });
`)
    await fs.writeFile(path.join(root, 'index.md'), `<script setup>\nimport TypeScriptReference from ${JSON.stringify(component)};\n</script>\n\n# Guide\n\n<TypeScriptReference href="${missing}" />\n`)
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
    await assert.rejects(fs.access(path.join(root, 'nodejs/types')))
})
