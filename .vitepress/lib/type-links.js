// Checks type links in VitePress-rendered guides, using the generated reference files.
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { Parser } from 'htmlparser2'

const DIRECTORY = fileURLToPath(new URL('../../node.js/types/', import.meta.url))

export function typePagesAvailable(base, distDirectory, exists = existsSync) {
    if (base && !['localhost', '127.0.0.1', '[::1]'].includes(new URL(base).hostname)) return true
    return exists(path.join(distDirectory, 'node.js/types/index.html'))
}

export function typeLinkCheck(md, { typeDirectory = DIRECTORY, base = '/', siteURL = 'https://reference.invalid' } = {}) {
    const origin = new URL(siteURL).origin
    const basePath = new URL(base, origin + '/').pathname.replace(/\/?$/, '/')
    const stripBase = pathname => basePath !== '/' && pathname.startsWith(basePath) ? '/' + pathname.slice(basePath.length) : pathname
    const files = new Map()
    return (html, env = {}) => {
        if (process.env.NODE_ENV !== 'production' || !existsSync(path.join(typeDirectory, 'index.md'))) return
        const page = new URL(basePath + (env.relativePath ?? 'index.md').replace(/\.md$/, '.html'), origin)
        const links = []
        new Parser({ onopentag(name, attrs) {
            if (name === 'typescriptreference' || (name === 'a' && attrs.href)) {
                links.push({ href: attrs.href ?? '', component: name === 'typescriptreference' })
            }
        } }).end(html)
        const fail = (href, reason) => { throw new Error(`${env.realPath ?? env.path ?? env.relativePath}: ${reason}: ${href}`) }
        for (const { href, component } of links) {
            let url
            try { url = new URL(href, page) } catch {
                if (component) fail(href, 'invalid type-reference URL')
                continue
            }
            if (url.origin !== origin) {
                if (component) fail(href, 'invalid type-reference origin')
                continue
            }
            let pathname
            try { pathname = decodeURIComponent(url.pathname) } catch {
                if (component || /^\/(?:node\.js\/types|types\/out)(?:\/|$)/.test(stripBase(url.pathname))) fail(href, 'invalid type-reference URL')
                continue
            }
            const based = pathname.startsWith(basePath)
            pathname = stripBase(pathname)
            if (!pathname.startsWith('/node.js/types/') && pathname !== '/node.js/types') {
                if (component || pathname.startsWith('/types/out/')) fail(href, 'invalid type-reference URL')
                continue
            }
            if (!component && basePath !== '/' && !based) fail(href, 'type-reference URL is missing the configured base path')
            const name = pathname.slice('/node.js/types'.length).replace(/^\//, '').replace(/\.html$/, '') || 'index'
            if (name.includes('/') || name.includes('\\') || name.endsWith('.md')) fail(href, 'invalid type-reference URL')
            if (!files.has(name)) {
                let source
                try { source = readFileSync(path.join(typeDirectory, name + '.md'), 'utf8') } catch { fail(href, 'missing type-reference page') }
                const ids = new Set()
                const parser = new Parser({ onopentag(_tag, attrs) { if (attrs.id) ids.add(attrs.id) } })
                for (const token of md.parse(source, {})) {
                    for (const child of [token, ...(token.children ?? [])]) {
                        if (['html_inline', 'html_block'].includes(child.type)) parser.write(child.content)
                    }
                }
                parser.end()
                files.set(name, ids)
            }
            const anchor = decodeURIComponent(url.hash.slice(1))
            if (anchor.startsWith('api-') && !files.get(name).has(anchor)) fail(href, 'missing API anchor')
        }
    }
}
