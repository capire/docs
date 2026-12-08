// Tests type-reference link collection, destination checks, and failure diagnostics.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { fileURLToPath } from 'node:url'
import { createMarkdownRenderer } from 'vitepress'
import { checkTypeLinks, collectLinks } from './check-links.js'

test('collects Markdown, reference-style, and static component links, not examples or comments', async () => {
    const md = await createMarkdownRenderer(process.cwd())
    const source = `# Guide
[direct](/nodejs/types/Function.one)

[reference][types]

[types]: /nodejs/types/Function.two

## Method <TypeScriptReference href="/nodejs/types/Function.three#api-call" />

<a href='/docs/nodejs/types/Function.four.html'>Reference</a>

<!-- <a href="/nodejs/types/comment">ignored</a> -->

\`[inline](/nodejs/types/example)\`

\`\`\`md
[example](/nodejs/types/example)
<TypeScriptReference href="/nodejs/types/example" />
\`\`\`

    [indented](/nodejs/types/example)
`
    assert.deepEqual(collectLinks(source, md), [
        { href: '/nodejs/types/Function.one', line: 2 },
        { href: '/nodejs/types/Function.two', line: 4 },
        { href: '/nodejs/types/Function.three#api-call', line: 8, html: true, component: true },
        { href: '/docs/nodejs/types/Function.four.html', line: 10, html: true },
    ])
})

test('checks production origins, malformed component URLs, and nested included links', async t => {
    const root = await fs.mkdtemp(path.join(process.env.TYPES_TEST_TMPDIR ?? os.tmpdir(), 'included-type-links-'))
    t.after(() => fs.rm(root, { recursive: true, force: true }))
    await fs.mkdir(path.join(root, 'guides/parts'), { recursive: true })
    await fs.mkdir(path.join(root, 'nodejs/types'), { recursive: true })
    await fs.writeFile(path.join(root, 'guides/guide.md'), `[production](https://docs.example.org/nodejs/types/missing)
[configured](https://docs.example.org/docs/nodejs/types/missing)
<TypeScriptReference href="/nodejs/type/missing" />
<TypeScriptReference href="/nodejs/types/Function.valid.md" />
<!-- @include: ./parts/part.md -->
`)
    await fs.writeFile(path.join(root, 'guides/parts/part.md'), `[valid](../../nodejs/types/Function.valid)
[missing](../../nodejs/types/missing)
<!-- @include: ./nested.md{2,2} -->
`)
    await fs.writeFile(path.join(root, 'guides/parts/nested.md'), '# Part\n[missing](/nodejs/types/nested-missing)\n[excluded](/nodejs/types/excluded)\n')
    await fs.writeFile(path.join(root, 'nodejs/types/Function.valid.md'), '# API\n')
    const result = await checkTypeLinks({
        srcDir: root, pages: ['guides/guide.md', 'nodejs/types/Function.valid.md'],
        site: { base: '/docs/', themeConfig: { capire: { siteURL: 'https://docs.example.org/docs/' } } },
    }, await createMarkdownRenderer(root))
    assert.equal(result.references.length, 7)
    assert.equal(result.errors.length, 6)
    assert(result.errors.some(error => error.file === 'guides/parts/part.md' && error.line === 2))
    assert(result.errors.some(error => error.file === 'guides/parts/nested.md' && error.line === 2))
    assert(!result.references.some(reference => reference.href.includes('/excluded')))
})

test('staged targets replace old generated pages during validation', async t => {
    const root = await fs.mkdtemp(path.join(process.env.TYPES_TEST_TMPDIR ?? os.tmpdir(), 'staged-type-links-'))
    t.after(() => fs.rm(root, { recursive: true, force: true }))
    await fs.mkdir(path.join(root, 'nodejs/types'), { recursive: true })
    await fs.mkdir(path.join(root, 'staged'))
    await fs.writeFile(path.join(root, 'guide.md'), '[new](/nodejs/types/New#api-call)\n')
    await fs.writeFile(path.join(root, 'staged/New.md'), '# New\n\n<a id="api-call"></a>\n')
    const result = await checkTypeLinks({ srcDir: root, pages: ['guide.md', 'nodejs/types/New.md'], site: { base: '/' } }, await createMarkdownRenderer(root), path.join(root, 'staged'))
    assert.deepEqual(result.errors, [])
})

test('pre-build checks defer targets but reject invalid component URLs; post-build checks are strict', async t => {
    const root = await fs.mkdtemp(path.join(process.env.TYPES_TEST_TMPDIR ?? os.tmpdir(), 'deferred-type-links-'))
    t.after(() => fs.rm(root, { recursive: true, force: true }))
    await fs.writeFile(path.join(root, 'guide.md'), '[Types](/nodejs/types/missing)\n\n<TypeScriptReference href="http://[invalid" />\n\n<TypeScriptReference href="" />\n')
    const config = { srcDir: root, pages: ['guide.md'], site: { base: '/' } }
    const md = await createMarkdownRenderer(root)
    const before = await checkTypeLinks(config, md, undefined, { deferTargets: true })
    assert.equal(before.deferred.length, 1)
    assert.equal(before.errors.length, 2)
    const after = await checkTypeLinks(config, md)
    assert.equal(after.deferred.length, 0)
    assert.equal(after.errors.length, 3)
    assert(after.errors.some(error => error.reason.startsWith('404:')))
})

test('only configured origins are used, with an environment fallback and no deployment aliases', async t => {
    const root = await fs.mkdtemp(path.join(process.env.TYPES_TEST_TMPDIR ?? os.tmpdir(), 'type-link-origins-'))
    t.after(() => fs.rm(root, { recursive: true, force: true }))
    const original = process.env.SITE_HOSTNAME
    t.after(() => { if (original === undefined) delete process.env.SITE_HOSTNAME; else process.env.SITE_HOSTNAME = original })
    process.env.SITE_HOSTNAME = 'https://environment.example/'
    await fs.writeFile(path.join(root, 'guide.md'), `[configured](//configured.example/docs/nodejs/types/Missing)
[relative](/nodejs/types/Missing)
[environment](https://environment.example/docs/nodejs/types/Missing)
[unrelated](https://unrelated.example/docs/nodejs/types/Missing)
`)
    const config = {
        srcDir: root, pages: ['guide.md'],
        site: { base: '/docs/', themeConfig: { capire: { siteURL: new URL('http://configured.example/docs/') } } },
    }
    const md = await createMarkdownRenderer(root)
    const configured = await checkTypeLinks(config, md)
    assert.equal(configured.references.length, 2)
    assert.equal(configured.errors.length, 2)
    await fs.writeFile(path.join(root, 'guide.md'), '[environment](//environment.example/docs/nodejs/types/Missing)\n')
    delete config.site.themeConfig
    assert.equal((await checkTypeLinks(config, md)).errors.length, 1)
    delete process.env.SITE_HOSTNAME
    await fs.writeFile(path.join(root, 'guide.md'), '[relative](/nodejs/types/Missing)\n')
    assert.equal((await checkTypeLinks(config, md)).errors.length, 1)
})

test('deployment hostnames, local ports, and internal base paths come entirely from configuration', async t => {
    const root = await fs.mkdtemp(path.join(process.env.TYPES_TEST_TMPDIR ?? os.tmpdir(), 'configured-deployment-links-'))
    t.after(() => fs.rm(root, { recursive: true, force: true }))
    await fs.mkdir(path.join(root, 'guides'))
    const md = await createMarkdownRenderer(root)
    for (const siteURL of [
        'http://localhost:8123/workspace/',
        'https://internal.example/tenant/cap/docs/',
        'https://renamed.example/different/site/',
    ]) {
        const url = new URL(siteURL)
        await fs.writeFile(path.join(root, 'guides/guide.md'), `[absolute](${siteURL}nodejs/types/Missing)
[relative](../nodejs/types/Missing)
[other site](https://unrelated.example/nodejs/types/Missing)
<TypeScriptReference href="http://localhost:9999/workspace/nodejs/types/Missing" />
`)
        const result = await checkTypeLinks({
            srcDir: root, pages: ['guides/guide.md'],
            site: { base: url.pathname, themeConfig: { capire: { siteURL } } },
        }, md)
        assert.equal(result.references.length, 3)
        assert.equal(result.errors.filter(error => error.reason.startsWith('404:')).length, 2)
        assert.equal(result.errors.filter(error => error.reason === 'invalid type-reference URL').length, 1)
    }
})

test('checks all published guides, rewritten routes, relative links, obsolete pages, and API anchors', async t => {
    const root = await fs.mkdtemp(path.join(process.env.TYPES_TEST_TMPDIR ?? os.tmpdir(), 'type-links-'))
    t.after(() => fs.rm(root, { recursive: true, force: true }))
    const files = {
        '@external/guides/unlisted.md': `[valid](../nodejs/types/Function.serve.md)
[base](/docs/nodejs/types/Function.serve.html?view=full)
[canonical](https://docs.example.org/docs/nodejs/types/Function.serve)
<TypeScriptReference href="/nodejs/types/Function.serve#api-call" />
[old](/nodejs/types/cds-dk.package.lib.build.Class.Plugin)
[legacy](/types/out/Function.serve)
[missing anchor](/nodejs/types/Function.serve#api-missing)
[other site](https://example.com/nodejs/types/not-local)
`,
        '@external/nodejs/types/Function.serve.md': '# serve\n\n<a id="api-call"></a>\n',
        '@external/nodejs/types/index.md': '# API\n',
        '@external/guides/index.md': '[relative](../nodejs/types/)\n',
        '@external/index.md': '[relative](./nodejs/types/)\n',
        '@external/guides/hidden.md': '[hidden](/nodejs/types/missing)\n',
    }
    for (const [file, content] of Object.entries(files)) {
        await fs.mkdir(path.dirname(path.join(root, file)), { recursive: true })
        await fs.writeFile(path.join(root, file), content)
    }
    const pages = Object.keys(files).filter(file => !file.endsWith('/hidden.md'))
    const config = {
        srcDir: root, pages: [...pages, 'generated-guide.md'],
        site: { base: '/docs/', themeConfig: { capire: { siteURL: 'https://docs.example.org/docs/' } } },
        dynamicRoutes: [{ path: 'generated-guide.md', content: '[API](/nodejs/types/Function.serve)\n' }],
        rewrites: { map: Object.fromEntries(pages.map(file => [file, file.replace('@external/', '')])) },
    }
    const md = await createMarkdownRenderer(root)
    const result = await checkTypeLinks(config, md)
    assert.equal(result.references.length, 10)
    assert.deepEqual(result.errors.map(({ line, href, reason }) => ({ line, href, reason })), [
        { line: 5, href: '/nodejs/types/cds-dk.package.lib.build.Class.Plugin', reason: '404: no published page' },
        { line: 6, href: '/types/out/Function.serve', reason: '404: no published page' },
        { line: 7, href: '/nodejs/types/Function.serve#api-missing', reason: 'missing API anchor' },
    ])
    assert(result.errors.every(error => error.file === '@external/guides/unlisted.md'))
})

test('CLI reports source locations and exits unsuccessfully for a missing page', async t => {
    const root = await fs.mkdtemp(path.join(process.env.TYPES_TEST_TMPDIR ?? os.tmpdir(), 'type-links-cli-'))
    t.after(() => fs.rm(root, { recursive: true, force: true }))
    await fs.mkdir(path.join(root, 'guides'))
    await fs.writeFile(path.join(root, 'guides/unlisted.md'), '# Unlisted\n\n[stale](/nodejs/types/Variable.serve)\n')
    await assert.rejects(promisify(execFile)(process.execPath, [fileURLToPath(new URL('check-links-cli.js', import.meta.url)), root, '--require-generated']), error => {
        assert.equal(error.code, 1)
        assert.match(error.stderr, /guides\/unlisted\.md:3: 404: no published page: \/nodejs\/types\/Variable\.serve/)
        assert.match(error.stdout, /Checked 1 guide links to type references; 1 broken/)
        return true
    })
})
