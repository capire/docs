// Expands guide includes as data while retaining source locations for link diagnostics.
import fs from 'node:fs/promises'
import path from 'node:path'

export async function expandGuide(markdown, filename, md, root, ancestors = []) {
    if (ancestors.includes(filename)) throw new Error(`Circular guide include: ${filename}`)
    const lines = markdown.replace(/\r\n/g, '\n').split('\n')
    const allowed = new Set()
    for (const token of md.parse(markdown, {})) {
        const html = [token, ...(token.children ?? [])].filter(child => ['html_inline', 'html_block'].includes(child.type))
        for (const child of html) {
            for (const match of child.content.matchAll(/<!--\s*@include:\s*(.*?)\s*-->/g)) allowed.add(match[0])
        }
    }
    const expanded = []
    const origins = []
    for (let index = 0; index < lines.length; index++) {
        const match = /^(.*?)((?:<!--\s*@include:\s*(.*?)\s*-->))(.*?)$/.exec(lines[index])
        if (!match || !allowed.has(match[2])) {
            expanded.push(lines[index])
            origins.push({ file: filename, line: index + 1 })
            continue
        }
        let spec = match[3]
        const range = /\{(\d*),(\d*)\}$/.exec(spec)
        if (range) spec = spec.slice(0, range.index)
        const region = /#([^\s{]+)$/.exec(spec)
        if (region) spec = spec.slice(0, region.index)
        const include = path.resolve(spec.startsWith('@') ? root : path.dirname(filename), spec.startsWith('@') ? spec.replace(/^@\/?/, '') : spec)
        const real = await fs.realpath(include)
        const relative = path.relative(await fs.realpath(root), real)
        if (relative.startsWith('..') || path.isAbsolute(relative)) throw new Error(`Guide include outside source root: ${include}`)
        const text = await fs.readFile(include, 'utf8')
        let content = text.replace(/\r\n/g, '\n').split('\n').map((line, i) => ({ text: line, line: i + 1 }))
        if (path.extname(include) === '.md' && (!range || region)) {
            const frontmatter = /^---\n[\s\S]*?\n---(?:\n|$)/.exec(text.replace(/\r\n/g, '\n'))
            if (frontmatter) content = content.slice(frontmatter[0].split('\n').length - 1)
        }
        if (region) {
            const marker = new RegExp(`#region\\s+${region[1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:\\s|$)`)
            const start = content.findIndex(line => marker.test(line.text))
            if (start >= 0) {
                let depth = 1
                let end = -1
                for (let i = start + 1; i < content.length; i++) {
                    if (/#region\b/.test(content[i].text)) depth++
                    if (/#endregion\b/.test(content[i].text) && --depth === 0) { end = i; break }
                }
                if (end < 0) throw new Error(`Unclosed include region: ${spec}#${region[1]}`)
                content = content.slice(start + 1, end)
            } else {
                const headings = md.parse(text, {}).filter(token => token.type === 'heading_open' && token.map)
                const startHeading = headings.findIndex(token => token.attrGet('id') === region[1])
                if (startHeading < 0) throw new Error(`Missing include heading: ${spec}#${region[1]}`)
                const heading = headings[startHeading]
                const end = headings.slice(startHeading + 1).find(token => Number(token.tag.slice(1)) <= Number(heading.tag.slice(1)))?.map[0] ?? Infinity
                content = content.filter(line => line.line > heading.map[1] && line.line <= end)
            }
        }
        if (range) {
            const start = Number(range[1] || 1)
            const end = Number(range[2] || content.length)
            if (start < 1 || end < start || end > content.length) throw new Error(`Invalid guide include range: ${match[3]}`)
            content = content.slice(start - 1, end)
        }
        const nested = await expandGuide(content.map(line => line.text).join('\n'), include, md, root, [...ancestors, filename])
        const nestedLines = nested.markdown.split('\n')
        nestedLines[0] = match[1] + nestedLines[0]
        nestedLines[nestedLines.length - 1] += match[4]
        const rebase = !match[1].trim() && !match[4].trim() && path.extname(include) === '.md'
        expanded.push(...nestedLines)
        origins.push(...nested.origins.map(origin => ({
            ...origin,
            line: origin.file === include ? content[origin.line - 1]?.line ?? origin.line : origin.line,
            rebase: rebase || origin.rebase,
        })))
    }
    return { markdown: expanded.join('\n'), origins }
}
