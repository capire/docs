// Extracts inert signature previews, resolves reference filenames, and excludes preview icons from the TOC.
export function signatureFromMarkdown(markdown, anchor) {
    let source = markdown.replace(/\r\n/g, '\n')
    if (anchor) {
        try { anchor = decodeURIComponent(anchor) } catch { return null }
        const marker = `<a id="${anchor}"></a>`
        const start = source.indexOf(marker)
        if (start < 0) return null
        source = source.slice(start + marker.length)
        const end = source.indexOf('\n<a id=')
        if (end >= 0) source = source.slice(0, end)
    }
    const fenced = source.match(/^(`{3,}|~{3,})(?:ts|typescript)[^\n]*\n([\s\S]*?)^\1[ \t]*(?:\n|$)/m)
    // Fenced declarations are already TypeScript: preserve their literal syntax.
    if (fenced) return fenced[2].trim()
    const block = source.match(/^((?:>[^\n]*(?:\n|$))+)/m)?.[1]
    if (!block) return null
    return block
        .replace(/^>\s?/gm, '')
        .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
        .replace(/\\([\\`*_{}[\]()<>|])/g, '$1')
        .replace(/\*\*([^*]+)\*\*/g, '$1')
        .replace(/(`+)(.*?)\1/g, (_match, _ticks, text) =>
            text.startsWith(' ') && text.endsWith(' ') && text.trim() ? text.slice(1, -1) : text)
        .trim()
}

export function typeReferenceFilename(href) {
    const url = href.split(/[?#]/)[0]
    const prefix = '/node.js/types/'
    if (!url.startsWith(prefix)) return null
    let name
    try { name = decodeURIComponent(url.slice(prefix.length)) } catch { return null }
    if (!name || name.includes('/') || name.includes('\\') || ['.', '..'].includes(name)) return null
    return name.replace(/\.(?:md|html)$/, '') + '.md'
}

// The inline TOC copies heading markup; do not duplicate interactive peek icons.
export function install(md) {
    const renderToc = md.renderer.rules.toc_body
    if (renderToc) {
        md.renderer.rules.toc_body = (...args) => renderToc(...args)
            .replace(/<TypeScriptReference\b[^>]*\/>/gi, '')
    }
}
