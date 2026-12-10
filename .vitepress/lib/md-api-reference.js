// Sanitizes generated API references and disables executable Markdown features.
import sanitizeHtml from 'sanitize-html'
import { highlightingStyles } from './type-highlighting.js'
import { typeLinkCheck } from './type-links.js'

// Downloaded API documentation is data, not a source of Vue components or code.
export function install(md, options) {
    const checkLinks = typeLinkCheck(md, options)
    const asynchronous = new WeakSet()
    const isReference = env => /(?:^|\/)node\.js\/types\//.test(
        (env?.relativePath || env?.path || env?.realPath || '').replaceAll('\\', '/'))
    function metadata(env) {
        if (!env) return
        if (isReference(env)) (env.frontmatter ??= {}).editLink = false
        if (process.env.NODE_ENV !== 'production' && Array.isArray(env.links)) {
            const keep = env.links.map((url, index) => ({ url, index }))
                .filter(({ url }) => !/(?:^|\/)node\.js\/types(?:\/|$)/.test(url))
            env.links = keep.map(({ url }) => url)
            if (env.linkLines) env.linkLines = keep.map(({ index }) => env.linkLines[index])
        }
    }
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
    if (md.renderAsync) {
        const renderAsync = md.renderAsync.bind(md)
        md.renderAsync = async (source, env = {}) => {
            if (!isReference(env)) {
                const html = await renderAsync(source, env)
                checkLinks(html, env)
                metadata(env)
                return html
            }
            // Check before VitePress's include/snippet plugins read any files.
            if (/<!--\s*@include\s*:|<<</i.test(source)) {
                throw new Error('File includes and snippets are disabled in API references')
            }
            asynchronous.add(env)
            try {
                // Preserve internal highlighting placeholders until they resolve;
                // raw source HTML is still sanitized before SFC extraction below.
                const html = await renderAsync(source, env)
                metadata(env)
                return finish(html)
            } finally {
                asynchronous.delete(env)
            }
        }
    }
    const render = md.renderer.render.bind(md.renderer)
    md.renderer.render = (tokens, options, env) => {
        if (!isReference(env)) {
            const html = render(tokens, options, env)
            metadata(env)
            return html
        }
        // Sanitize before html_block rendering, which VitePress uses to extract
        // <script setup> and other SFC blocks into executable build inputs.
        function sanitizeTokens(items) {
            for (const token of items) {
                if (token.type === 'fence') {
                    // Syntax highlighting only: no live components, model
                    // definitions, or Twoslash imports from downloaded examples.
                    token.info = `${token.info.trim().split(/\s+/)[0]} notwoslash`
                    token.attrs = null
                }
                // Images can cause build-time asset imports before final HTML
                // sanitization, including files outside the documentation tree.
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
        sanitizeTokens(tokens)
        const html = render(tokens, options, env)
        metadata(env)
        return asynchronous.has(env) ? html : finish(html)
    }
}
