// Labels generated detail pages with their source npm package and installed version.
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { MarkdownPageEvent } from 'typedoc-plugin-markdown'

function childPackage(model, project) {
    for (const child of model.children ?? []) {
        const symbol = project.getSymbolIdFromReflection(child)
        const name = symbol?.fileName ? symbol.packageName : childPackage(child, project)
        if (name) return name
    }
}

export function load(app) {
    const versions = new Map()
    app.renderer.on(MarkdownPageEvent.END, page => {
        if (!page.isReflectionEvent() || page.model.isProject()) return
        let name
        for (let model = page.model; model && !model.isProject() && !name; model = model.parent) {
            const symbol = page.project.getSymbolIdFromReflection(model)
            if (symbol?.fileName) name = symbol.packageName
        }
        name ??= childPackage(page.model, page.project)
        // Synthetic projects and the aggregate index have no owning npm package.
        if (!name || !/^(?:@[a-z0-9][\w.-]*\/)?[a-z0-9][\w.-]*$/i.test(name)) return
        if (!versions.has(name)) {
            const metadata = JSON.parse(readFileSync(path.join(app.options.getValue('basePath'), name, 'package.json'), 'utf8'))
            if (typeof metadata.version !== 'string' || !/^[\w.+-]+$/.test(metadata.version)) throw new Error(`Invalid package version for ${name}`)
            versions.set(name, metadata.version)
        }
        page.contents = `**Package:** \`${name}\` · **Version:** \`${versions.get(name)}\`\n\n${page.contents}`
    })
}
