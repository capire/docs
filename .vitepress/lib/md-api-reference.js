// Sanitizes generated API references and disables executable Markdown features.
import sanitizeHtml from 'sanitize-html'
import { highlightingStyles } from './type-highlighting.js'
import { typeLinkCheck } from './type-links.js'

const policy = {
    allowedAttributes: { ...sanitizeHtml.defaults.allowedAttributes, '*': ['id', 'class'] },
    allowedSchemes: ['http', 'https', 'mailto'],
    allowProtocolRelative: false,
}

function finish(html) {
    const safe = sanitizeHtml(html, {
        ...policy,
        allowedAttributes: { ...policy.allowedAttributes, span: ['style'], pre: ['style', 'tabindex'] },
        allowedStyles: { span: highlightingStyles, pre: highlightingStyles },
    })
    return `<div v-pre>\n${safe}\n</div>\n`
}

// Apply before VitePress extracts executable SFC blocks or imports image assets.
function sanitizeTokens(tokens) {
    for (const token of tokens) {
        if (token.type === 'fence') {
            // Highlighting only: no live components, models or Twoslash imports.
            token.info = `${token.info.trim().split(/\s+/)[0]} notwoslash`
            token.attrs = null
        }
        if (token.type === 'image') {
            token.type = 'text'
            token.tag = ''
            token.attrs = null
            token.children = null
        }
        if (['html_block', 'html_inline'].includes(token.type)) {
            token.content = sanitizeHtml(token.content, policy)
        }
        if (token.children) sanitizeTokens(token.children)
    }
}

function isReference(env) {
    return /(?:^|\/)node\.js\/types\//.test(
        (env?.relativePath || env?.path || env?.realPath || '').replaceAll('\\', '/'))
}

// Guides defer absent references in dev; generated pages never expose edit links.
function metadata(env) {
    if (!env) return
    if (isReference(env)) (env.frontmatter ??= {}).editLink = false
    if (process.env.NODE_ENV === 'production' || !Array.isArray(env.links)) return
    const keep = env.links.map((url, index) => ({ url, index }))
        .filter(({ url }) => !/(?:^|\/)node\.js\/types(?:\/|$)/.test(url))
    env.links = keep.map(({ url }) => url)
    if (env.linkLines) env.linkLines = keep.map(({ index }) => env.linkLines[index])
}

// Downloaded API documentation is data, not a source of Vue components or code.
export function install(md, options) {
    const checkLinks = typeLinkCheck(md, options)
    const asynchronous = new WeakSet()
    if (md.renderAsync) {
        const renderAsync = md.renderAsync.bind(md)
        md.renderAsync = async (source, env = {}) => {
            const reference = isReference(env)
            // Check before VitePress's include/snippet plugins read any files.
            if (reference && /<!--\s*@include\s*:|<<</i.test(source)) {
                throw new Error('File includes and snippets are disabled in API references')
            }
            if (reference) asynchronous.add(env)
            try {
                // Preserve internal highlighting placeholders until they resolve;
                // raw source HTML is still sanitized before SFC extraction below.
                const html = await renderAsync(source, env)
                if (!reference) checkLinks(html, env)
                metadata(env)
                return reference ? finish(html) : html
            } finally {
                if (reference) asynchronous.delete(env)
            }
        }
    }
    const render = md.renderer.render.bind(md.renderer)
    md.renderer.render = (tokens, options, env) => {
        const reference = isReference(env)
        if (reference) sanitizeTokens(tokens)
        const html = render(tokens, options, env)
        metadata(env)
        return reference && !asynchronous.has(env) ? finish(html) : html
    }
}
