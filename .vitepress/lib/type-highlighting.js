// Allows safe highlighting colors in reference pages and signature previews.
const color = /^#(?:[\da-f]{3}|[\da-f]{4}|[\da-f]{6}|[\da-f]{8})$/i

// Only palette colors may survive final HTML sanitization.
// Raw source HTML is still sanitized without any style attributes beforehand.
export const highlightingStyles = {
    color: [color],
    'background-color': [color],
    '--shiki-light': [color],
    '--shiki-dark': [color],
    '--shiki-light-bg': [color],
    '--shiki-dark-bg': [color],
}

export function highlightedTokenStyle(token, dark) {
    const variant = token.variants?.[dark ? 'dark' : 'light']
    const styles = variant?.htmlStyle ?? token.htmlStyle ?? {}
    const value = styles[dark ? '--shiki-dark' : '--shiki-light'] ?? styles.color ?? variant?.color ?? token.color
    return typeof value === 'string' && color.test(value) ? { color: value } : {}
}
