import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { install, signatureFromMarkdown, typeReferenceFilename } from '../.vitepress/lib/type-signature.js'

test('preview reads TypeDoc signatures without maintaining declaration copies', () => {
    const source = '# Variable: serve\n\n> `const` **serve**: (`service`: `string`) => `Promise`\\<[`cds_services`](services.md)\\> & [`cds_serve_fluent`](fluent.md)\n\nDescription'
    assert.equal(signatureFromMarkdown(source), 'const serve: (service: string) => Promise<cds_services> & cds_serve_fluent')
    assert.equal(signatureFromMarkdown('# No declaration'), null)
})

test('signature presentation preserves literal wildcards and template literal types', () => {
    assert.equal(signatureFromMarkdown('> **serve**(`name`: `"*"`): `` `Hello ${Name}` ``'), 'serve(name: "*"): `Hello ${Name}`')
})

test('preview lookup only selects files in the generated reference', () => {
    assert.equal(typeReferenceFilename('/nodejs/types/Variable.serve'), 'Variable.serve.md')
    assert.equal(typeReferenceFilename('/nodejs/types/Variable.serve.html#parameters'), 'Variable.serve.md')
    for (const href of ['https://untrusted.example/file', '/nodejs/types/../secret', '/nodejs/types/%2fsecret', '/nodejs/types/%zz']) {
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
    const md = { renderer: { rules: { toc_body: () => '<a href="#serve">serve <TypeScriptReference href="/nodejs/types/serve" /></a>' } } }
    install(md)
    assert.equal(md.renderer.rules.toc_body(), '<a href="#serve">serve </a>')
})
