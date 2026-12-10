// Tests build-only generation order and a clean dev/partial build without type pages.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { build, createServer } from 'vitepress'
import { Parser } from 'htmlparser2'
import { isTypeBuild, prepareTypeReferences } from './build-types.js'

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
    const renderer = fileURLToPath(new URL('../../../.vitepress/lib/md-api-reference.js', import.meta.url))
    await fs.writeFile(path.join(root, '.vitepress/config.mjs'), `
import { prepareTypeReferences } from ${JSON.stringify(helper)};
import { install } from ${JSON.stringify(renderer)};
import fs from 'node:fs/promises';
const config = {
  themeConfig: { editLink: { pattern: 'https://example.org/edit/:path' } },
  markdown: { config: md => { md.renderer.rules.em_open = () => '<em data-configured="true">'; install(md, { typeDirectory: ${JSON.stringify(path.join(root, 'node.js/types'))} }) } }
};
await prepareTypeReferences({
  generate: async () => {
    await fs.mkdir(${JSON.stringify(path.join(root, 'node.js/types'))}, { recursive: true });
    await fs.writeFile(${JSON.stringify(path.join(root, 'node.js/types/Generated.md'))}, '# Generated reference');
    await fs.writeFile(${JSON.stringify(path.join(root, 'node.js/types/index.md'))}, '# API');
  }
});
export default config;
`)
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
    const root = await fixture(t)
    const helper = fileURLToPath(new URL('build-types.js', import.meta.url))
    const renderer = fileURLToPath(new URL('../../../.vitepress/lib/md-api-reference.js', import.meta.url))
    const component = fileURLToPath(new URL('../../../.vitepress/theme/components/TypeScriptReference.vue', import.meta.url))
    const missing = `/node.js/types/DefinitelyMissing-${path.basename(root)}`
    await fs.writeFile(path.join(root, '.vitepress/config.mjs'), `
import { prepareTypeReferences } from ${JSON.stringify(helper)};
import { install } from ${JSON.stringify(renderer)};
await prepareTypeReferences({ generate: async () => {} });
export default { markdown: { config: md => install(md, { typeDirectory: ${JSON.stringify(path.join(root, 'node.js/types'))} }) } };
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
    await assert.rejects(fs.access(path.join(root, 'node.js/types')))
})
