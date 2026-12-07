// Checks guide links against published type-reference pages and API anchors.
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createMarkdownRenderer, resolveConfig } from 'vitepress'
import { Parser } from 'htmlparser2'
import { expandGuide } from './guide-includes.js'
import { checkGeneratedState } from './generated-state.js'

const ORIGIN = 'https://cap.cloud.sap'
const SOURCE_ROOT = fileURLToPath(new URL('../../..', import.meta.url))

function route(filename) {
    return '/' + filename.replace(/\.(?:md|html)$/, '').replace(/(?:^|\/)index$/, '').replace(/\/$/, '')
}

// Parse, do not render: code examples and HTML comments are not links, and
// includes, highlighting, Vue, and source-provided scripts are never executed.
export function collectLinks(markdown, md) {
    const links = []
    const lineAt = (text, offset) => text.slice(0, offset).split('\n').length - 1
    const htmlLinks = (html, line) => {
        const parser = new Parser({
            onopentag(name, attributes) {
                if (attributes.href || name === 'typescriptreference') links.push({
                    href: attributes.href ?? '', line: line + lineAt(html, parser.startIndex),
                    html: true, ...(name === 'typescriptreference' ? { component: true } : {}),
                })
            },
        })
        parser.end(html)
    }
    for (const token of md.parse(markdown, {})) {
        const line = (token.map?.[0] ?? 0) + 1
        if (token.type === 'html_block' || token.type === 'html_inline') htmlLinks(token.content, line)
        if (token.type !== 'inline') continue
        let cursor = 0
        for (const child of token.children ?? []) {
            if (child.type === 'html_inline') {
                const offset = token.content.indexOf(child.content, cursor)
                htmlLinks(child.content, line + lineAt(token.content, Math.max(0, offset)))
                cursor = Math.max(cursor, offset + child.content.length)
            } else if (child.type === 'link_open') {
                if (child.attrGet('class')?.split(' ').includes('header-anchor')) continue
                const href = child.attrGet('href')
                // Reference-style URLs live in their definition, so report the
                // guide's link-use line rather than the definition's line.
                let offset = token.content.indexOf(href, cursor)
                if (offset < 0) offset = token.content.indexOf('[', cursor)
                links.push({ href, line: line + lineAt(token.content, Math.max(0, offset)) })
                cursor = Math.max(cursor, offset + 1)
            }
        }
    }
    return links
}

function typeTarget(href, guide, base, origins, component, html) {
    let url
    try { url = new URL(href, ORIGIN + base + guide.replace(/^\//, '')) } catch { return component ? { invalid: true } : null }
    if (!origins.has(url.origin) && !['localhost', '127.0.0.1'].includes(url.hostname)) {
        return component ? { invalid: true } : null
    }
    let pathname
    try { pathname = decodeURIComponent(url.pathname) } catch { pathname = url.pathname }
    if (base !== '/' && pathname.startsWith(base)) pathname = '/' + pathname.slice(base.length)
    if (!/^\/(?:nodejs\/types|types\/out)(?:\/|$)/.test(pathname)) return component ? { invalid: true } : null
    // Unlike Markdown links, raw HTML/component hrefs are not rewritten.
    if (html && pathname.endsWith('.md')) return { invalid: true }
    return { page: route(pathname.slice(1)), anchor: url.hash.slice(1) }
}

export async function checkTypeLinks(config, md, referenceDirectory, { deferTargets = false } = {}) {
    const pages = new Map(config.pages.map(source => [route(config.rewrites?.map?.[source] ?? source), source]))
    const dynamic = new Map((config.dynamicRoutes ?? []).map(page => [page.path, page]))
    const readPage = source => {
        if (referenceDirectory && source.startsWith('nodejs/types/')) return fs.readFile(path.join(referenceDirectory, source.slice('nodejs/types/'.length)), 'utf8')
        const page = dynamic.get(source)
        return page?.content !== undefined ? page.content : fs.readFile(path.join(config.srcDir, page?.route ?? source), 'utf8')
    }
    const references = []
    const errors = []
    const deferred = []
    const anchors = new Map()
    const origins = new Set([ORIGIN, 'https://cap.js.org'])
    for (const candidate of [process.env.SITE_HOSTNAME, config.site.themeConfig?.capire?.siteURL]) {
        if (candidate) origins.add(new URL(candidate).origin)
    }
    for (const source of [...config.pages].sort()) {
        const guide = '/' + (config.rewrites?.map?.[source] ?? source).replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
        if (guide.startsWith('/nodejs/types/')) continue
        const expanded = await expandGuide(await readPage(source), path.join(config.srcDir, source), md, config.srcDir)
        for (const link of collectLinks(expanded.markdown, md)) {
            const origin = expanded.origins[link.line - 1]
            let baseGuide = guide
            if (origin?.rebase && !link.html && link.href.startsWith('.') && config.markdown?.include?.rebaseRelativeUrls !== false) {
                const relative = path.relative(path.dirname(path.join(config.srcDir, source)), path.dirname(origin.file)).split(path.sep).join('/')
                baseGuide = path.posix.join(path.posix.dirname(guide), relative, '_include_')
            }
            const target = typeTarget(link.href, baseGuide, config.site.base, origins, link.component, link.html)
            if (!target) continue
            const reference = { file: origin ? path.relative(config.srcDir, origin.file).split(path.sep).join('/') : source, href: link.href, line: origin?.line ?? link.line }
            references.push(reference)
            if (target.invalid) {
                errors.push({ ...reference, reason: 'invalid type-reference URL' })
                continue
            }
            if (deferTargets) {
                deferred.push(reference)
                continue
            }
            const destination = pages.get(target.page)
            if (!destination) {
                errors.push({ ...reference, reason: '404: no published page' })
            } else if (target.anchor) {
                // Generated TypeDoc member links use explicit HTML anchors.
                if (!anchors.has(destination)) {
                    const text = await readPage(destination)
                    const ids = new Set()
                    const parser = new Parser({ onopentag(_name, attrs) { if (attrs.id) ids.add(attrs.id) } })
                    for (const token of md.parse(text, {})) {
                        if (token.type === 'html_block' || token.type === 'html_inline') parser.write(token.content)
                        for (const child of token.children ?? []) {
                            if (child.type === 'html_inline') parser.write(child.content)
                        }
                    }
                    parser.end()
                    anchors.set(destination, ids)
                }
                let anchor
                try { anchor = decodeURIComponent(target.anchor) } catch { anchor = target.anchor }
                // Ordinary heading fragments are handled by VitePress; only
                // check the explicit api- anchors emitted by TypeDoc here.
                if (anchor.startsWith('api-') && !anchors.get(destination).has(anchor)) {
                    errors.push({ ...reference, reason: 'missing API anchor' })
                }
            }
        }
    }
    return { references, errors, deferred }
}

export async function reportTypeLinks(root, referenceDirectory, { requireGenerated = false } = {}) {
    let deferTargets = false
    if (!referenceDirectory && !requireGenerated) {
        try { await checkGeneratedState(SOURCE_ROOT) } catch { deferTargets = true }
    }
    const config = await resolveConfig(root, 'serve', 'development')
    if (referenceDirectory) {
        config.pages = config.pages.filter(source => !source.startsWith('nodejs/types/'))
        config.pages.push(...(await fs.readdir(referenceDirectory)).filter(file => file.endsWith('.md')).map(file => `nodejs/types/${file}`))
    }
    const md = await createMarkdownRenderer(config.srcDir)
    const { references, errors, deferred } = await checkTypeLinks(config, md, referenceDirectory, { deferTargets })
    for (const { file, line, href, reason } of errors) {
        console.error(`${file}:${line}: ${reason}: ${href}`) // eslint-disable-line no-console
    }
    console.log(`Checked ${references.length - deferred.length} guide links to type references; ${errors.length} broken.`) // eslint-disable-line no-console
    if (deferred.length) console.log(`Deferred ${deferred.length} type-reference targets until npm run docs:build generates them.`) // eslint-disable-line no-console
    if (errors.length) throw new Error('Broken guide links to type references')
    return references
}
