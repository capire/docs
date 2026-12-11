// Tests signature preview extraction, safe highlighting, and reference lookup.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { install, signatureFromMarkdown, typeReferenceFilename } from '../../../.vitepress/lib/type-signature.js'
import { highlightedTokenStyle } from '../../../.vitepress/lib/type-highlighting.js'
import { codeToTokens } from 'shiki'
import { escapeDismiss } from '../../../.vitepress/lib/escape-dismiss.js'

test('preview reads TypeDoc signatures without maintaining declaration copies', () => {
    const source = '# Variable: serve\n\n> `const` **serve**: (`service`: `string`) => `Promise`\\<[`cds_services`](services.md)\\> & [`cds_serve_fluent`](fluent.md)\n\nDescription'
    assert.equal(signatureFromMarkdown(source), 'const serve: (service: string) => Promise<cds_services> & cds_serve_fluent')
    assert.equal(signatureFromMarkdown('# No declaration'), null)
})

test('signature presentation preserves literal wildcards and template literal types', () => {
    assert.equal(signatureFromMarkdown('> **serve**(`name`: `"*"`): `` `Hello ${Name}` ``'), 'serve(name: "*"): `Hello ${Name}`')
})

test('fenced TypeScript declarations preserve their literal syntax', () => {
    const code = 'const serve: (name: "**literal**") => `Hello ${Name}`'
    assert.equal(signatureFromMarkdown(`# Signature\n\n\`\`\`ts\n${code}\n\`\`\`\n`), code)
    assert.equal(signatureFromMarkdown(`~~~~typescript\n${code}\n~~~~\n`), code)
})

test('method previews select the linked anchor instead of the first declaration', () => {
    const source = '<a id="api-at"></a>\n\n### at()\n\n```ts\nat(path: string): Fluent;\n```\n\n<a id="api-from"></a>\n\n### from()\n\n```ts\nfrom(model: CSN): Fluent;\n```\n'
    assert.equal(signatureFromMarkdown(source, 'api-from'), 'from(model: CSN): Fluent;')
    assert.equal(signatureFromMarkdown(source, 'api-at'), 'at(path: string): Fluent;')
    assert.equal(signatureFromMarkdown(source, 'api-missing'), null)
    assert.equal(signatureFromMarkdown(source, '%zz'), null)
    assert.equal(signatureFromMarkdown('<a id="api-empty"></a>\n\n' + source, 'api-empty'), null)
})

test('popup highlighting uses escaped tokens and theme colors, not HTML', async () => {
    const code = 'const value = "<script>untrustedCode()</script>{{ untrustedCode() }}"'
    const { tokens } = await codeToTokens(code, {
        lang: 'typescript', themes: { light: 'github-light', dark: 'github-dark' },
    })
    assert.equal(tokens.map(line => line.map(token => token.content).join('')).join('\n'), code)
    assert(new Set(tokens.flat().map(token => highlightedTokenStyle(token, false).color)).size > 1)
    const html = await renderToString(createSSRApp(() => h('pre', tokens.flat().map(token =>
        h('span', { style: highlightedTokenStyle(token, false) }, token.content)))))
    assert(!html.includes('<script>'))
    assert(html.includes('&lt;script&gt;'))
    const keyword = tokens[0][0]
    assert.notEqual(highlightedTokenStyle(keyword, false).color, highlightedTokenStyle(keyword, true).color)
})

test('token styles reject arbitrary CSS and executable values', () => {
    assert.deepEqual(highlightedTokenStyle({ htmlStyle: {
        color: 'url(https://untrusted.example/)', '--shiki-dark': 'expression(untrustedCode())',
        'font-weight': 'bold; position: fixed', 'background-image': 'url(untrusted)',
    } }, false), {})
    assert.deepEqual(highlightedTokenStyle({ htmlStyle: { color: '#123456', '--shiki-dark': '#abcdef' } }, true), { color: '#abcdef' })
})

test('preview lookup only selects files in the generated reference', () => {
    assert.equal(typeReferenceFilename('/node.js/types/Variable.serve'), 'Variable.serve.md')
    assert.equal(typeReferenceFilename('/node.js/types/Variable.serve.html#parameters'), 'Variable.serve.md')
    for (const href of ['https://untrusted.example/file', '/node.js/types/../secret', '/node.js/types/%2fsecret', '/node.js/types/%zz']) {
        assert.equal(typeReferenceFilename(href), null)
    }
})

test('preview text is escaped, not interpreted as Vue or HTML', async () => {
    const signature = signatureFromMarkdown('> `"<script>untrustedCode()</script>{{ untrustedCode() }}"`')
    const html = await renderToString(createSSRApp(() => h('pre', signature)))
    assert(!html.includes('<script>'))
    assert(html.includes('&lt;script&gt;'))
    assert(html.includes('{{ untrustedCode() }}'))
})

test('interactive icons are not copied into the inline table of contents', () => {
    const md = { renderer: { rules: { toc_body: () => '<a href="#serve">serve <TypeScriptReference href="/node.js/types/serve" /></a>' } } }
    install(md)
    assert.equal(md.renderer.rules.toc_body(), '<a href="#serve">serve </a>')
})

test('Escape dismisses pointer-opened previews from the global target and cleans up', () => {
    const window = new EventTarget()
    let visible = true
    let closed = 0
    const stop = escapeDismiss(window, () => visible, () => { visible = false; closed++ })
    const key = value => {
        const event = new Event('keydown')
        Object.defineProperty(event, 'key', { value })
        window.dispatchEvent(event)
    }
    key('Enter')
    assert.equal(closed, 0)
    key('Escape')
    assert.equal(closed, 1)
    key('Escape')
    assert.equal(closed, 1)
    visible = true
    stop()
    key('Escape')
    assert.equal(closed, 1)
})
