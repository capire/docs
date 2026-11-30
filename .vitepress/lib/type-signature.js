// Presentation only: read TypeDoc's first declaration, never interpret it as code.
export function signatureFromMarkdown(markdown) {
    const block = markdown.replace(/\r\n/g, '\n').match(/^((?:>[^\n]*(?:\n|$))+)/m)?.[1]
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
    const prefix = '/nodejs/types/'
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
