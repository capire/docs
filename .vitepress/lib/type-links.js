// Checks type links in VitePress-rendered guides, using the generated reference files.
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { Parser } from 'htmlparser2'

const DIRECTORY = fileURLToPath(new URL('../../node.js/types/', import.meta.url))
const TYPE_PATH = '/node.js/types'

export function typePagesAvailable(base, distDirectory, exists = existsSync) {
    if (base && !['localhost', '127.0.0.1', '[::1]'].includes(new URL(base).hostname)) return true
    return exists(path.join(distDirectory, 'node.js/types/index.html'))
}

// Ordinary links to other pages/sites are ignored; TS components must target this API.
function typeTarget(href, component, page, origin, basePath, fail) {
    const stripBase = pathname => basePath !== '/' && pathname.startsWith(basePath) ? '/' + pathname.slice(basePath.length) : pathname
    let url
    try { url = new URL(href, page) } catch {
        if (component) fail('invalid type-reference URL')
        return
    }
    if (url.origin !== origin) {
        if (component) fail('invalid type-reference origin')
        return
    }
    let pathname
    try { pathname = decodeURIComponent(url.pathname) } catch {
        if (component || /^\/(?:node\.js\/types|types\/out)(?:\/|$)/.test(stripBase(url.pathname))) fail('invalid type-reference URL')
        return
    }
    const based = pathname.startsWith(basePath)
    pathname = stripBase(pathname)
    if (!pathname.startsWith(TYPE_PATH + '/') && pathname !== TYPE_PATH) {
        if (component || pathname.startsWith('/types/out/')) fail('invalid type-reference URL')
        return
    }
    if (!component && basePath !== '/' && !based) fail('type-reference URL is missing the configured base path')
    const name = pathname.slice(TYPE_PATH.length).replace(/^\//, '').replace(/\.html$/, '') || 'index'
    if (name.includes('/') || name.includes('\\') || name.endsWith('.md')) fail('invalid type-reference URL')
    let anchor
    try { anchor = decodeURIComponent(url.hash.slice(1)) } catch { fail('invalid type-reference URL') }
    return { name, anchor }
}

// Parse only raw HTML anchors, never examples inside code fences.
function anchorIds(md, source) {
    const ids = new Set()
    const parser = new Parser({ onopentag(_tag, attrs) { if (attrs.id) ids.add(attrs.id) } })
    const tokens = md.parse(source, {}).flatMap(token => [token, ...(token.children ?? [])])
    for (const token of tokens) {
        if (['html_inline', 'html_block'].includes(token.type)) parser.write(token.content)
    }
    parser.end()
    return ids
}

export function typeLinkCheck(md, { typeDirectory = DIRECTORY, base = '/', siteURL = 'https://reference.invalid' } = {}) {
    const origin = new URL(siteURL).origin
    const basePath = new URL(base, origin + '/').pathname.replace(/\/?$/, '/')
    const files = new Map()
    return (html, env = {}) => {
        if (process.env.NODE_ENV !== 'production' || !existsSync(path.join(typeDirectory, 'index.md'))) return
        const page = new URL(basePath + (env.relativePath ?? 'index.md').replace(/\.md$/, '.html'), origin)
        new Parser({ onopentag(tag, attrs) {
            const component = tag === 'typescriptreference'
            if (!component && !(tag === 'a' && attrs.href)) return
            const href = attrs.href ?? ''
            const fail = reason => { throw new Error(`${env.realPath ?? env.path ?? env.relativePath}: ${reason}: ${href}`) }
            const target = typeTarget(href, component, page, origin, basePath, fail)
            if (!target) return
            if (!files.has(target.name)) {
                let source
                try { source = readFileSync(path.join(typeDirectory, target.name + '.md'), 'utf8') } catch { fail('missing type-reference page') }
                files.set(target.name, anchorIds(md, source))
            }
            if (target.anchor.startsWith('api-') && !files.get(target.name).has(target.anchor)) fail('missing API anchor')
        } }).end(html)
    }
}
