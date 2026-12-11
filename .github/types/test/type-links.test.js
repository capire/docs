// Tests link validation on VitePress-rendered content, including native include expansion.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { createMarkdownRenderer } from 'vitepress'
import { install } from '../../../.vitepress/lib/md-api-reference.js'
import { typeLinkCheck, typePagesAvailable } from '../../../.vitepress/lib/type-links.js'

test('rendered type links use configured deployment URLs and validate pages and anchors', async t => {
    const root = await fs.mkdtemp(path.join(process.env.TYPES_TEST_TMPDIR ?? os.tmpdir(), 'rendered-type-links-'))
    t.after(() => fs.rm(root, { recursive: true, force: true }))
    const previous = process.env.NODE_ENV
    t.after(() => { if (previous === undefined) delete process.env.NODE_ENV; else process.env.NODE_ENV = previous })
    const md = await createMarkdownRenderer(root)
    await fs.writeFile(path.join(root, 'index.md'), '# API\n')
    await fs.writeFile(path.join(root, 'Existing.md'), '# Existing\n\n<a id="api-call"></a>\n\n```html\n<a id="api-fake"></a>\n```\n')
    const check = typeLinkCheck(md, { typeDirectory: root, base: '/tenant/docs/', siteURL: 'https://configured.example/tenant/docs/' })
    const env = { relativePath: 'unlisted-guide.md' }
    process.env.NODE_ENV = 'development'
    check('<TypeScriptReference href="/node.js/types/Missing" />', env)
    process.env.NODE_ENV = 'production'
    check('<TypeScriptReference href="/node.js/types/Existing#api-call" />', env)
    check('<a href="https://configured.example/tenant/docs/node.js/types/Existing">API</a>', env)
    check('<a href="https://another.example/node.js/types/Missing">Other site</a>', env)
    assert.throws(() => check('<TypeScriptReference href="/node.js/types/Missing" />', env), /unlisted-guide.md: missing type-reference page/)
    assert.throws(() => check('<TypeScriptReference href="/node.js/types/Existing#api-fake" />', env), /missing API anchor/)
    assert.throws(() => check('<TypeScriptReference href="" />', env), /invalid type-reference URL/)
    assert.throws(() => check('<TypeScriptReference href="http://[invalid" />', env), /invalid type-reference URL/)
    assert.throws(() => check('<a href="/tenant/docs/node.js/types/Existing.md">API</a>', env), /invalid type-reference URL/)
    check('<a href="/assets/100%done.txt">Unrelated asset</a>', env)
    assert.throws(() => check('<a href="/tenant/docs/node.js/types/Invalid%name">API</a>', env), /invalid type-reference URL/)
    assert.throws(() => check('<TypeScriptReference href="/node.js/types/Existing#api-%zz" />', env), /invalid type-reference URL/)
    const relative = typeLinkCheck(md, { typeDirectory: root, base: './', siteURL: 'https://configured.example/' })
    relative('<a href="../../node.js/types/Existing.html#api-call">API</a>', { relativePath: 'guides/nested/guide.md' })
    assert.throws(() => relative('<a href="../../node.js/types/Missing.html">API</a>', { relativePath: 'guides/nested/guide.md' }), /missing type-reference page/)
})

test('native VitePress expansion exposes broken links in multiline, repeated, and inline includes', async t => {
    const root = await fs.mkdtemp(path.join(process.env.TYPES_TEST_TMPDIR ?? os.tmpdir(), 'native-include-type-links-'))
    t.after(() => fs.rm(root, { recursive: true, force: true }))
    const previous = process.env.NODE_ENV
    t.after(() => { if (previous === undefined) delete process.env.NODE_ENV; else process.env.NODE_ENV = previous })
    process.env.NODE_ENV = 'production'
    await fs.writeFile(path.join(root, 'index.md'), '# API\n')
    await fs.writeFile(path.join(root, 'Existing.md'), '# Existing\n')
    await fs.writeFile(path.join(root, 'broken.md'), '[Missing](/node.js/types/Missing)\n')
    await fs.writeFile(path.join(root, 'good.md'), 'Good content\n')
    await fs.writeFile(path.join(root, 'regions.md'), '<!-- #region sample -->\n[Existing](/node.js/types/Existing)\n<!-- #endregion -->\n<!-- #region sample -->\n[Missing](/node.js/types/Missing)\n<!-- #endregion -->\n')
    const md = await createMarkdownRenderer(root)
    install(md, { typeDirectory: root })
    for (const source of [
        '<!--\n@include: ./broken.md\n-->\n',
        '<!-- @include: ./good.md --><!-- @include: ./broken.md -->\n',
        '<!-- @include: ./regions.md#sample -->\n',
    ]) {
        await assert.rejects(md.renderAsync(source, { path: path.join(root, 'unlisted-guide.md'), relativePath: 'unlisted-guide.md' }), /missing type-reference page/)
    }
    await md.renderAsync('```md\n[Example](/node.js/types/Missing)\n```\n<!-- <a href="/node.js/types/Missing">Comment</a> -->', { relativePath: 'guide.md' })
})

test('HTTP checks defer local type pages before building, but not remote deployments', () => {
    assert.equal(typePagesAvailable(undefined, 'dist', () => false), false)
    assert.equal(typePagesAvailable('http://localhost:5173/docs/', 'dist', () => false), false)
    assert.equal(typePagesAvailable('http://127.0.0.1:5173/docs/', 'dist', () => true), true)
    assert.equal(typePagesAvailable('https://remote.example/site/', 'dist', () => false), true)
})
