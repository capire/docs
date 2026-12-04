// Selects the locked TypeDoc toolchain without unrelated documentation dependencies.
import path from 'node:path'

export function generationToolchain(packages) {
    const selected = {}
    function resolve(name, from = '') {
        let directory = from
        while (true) {
            const candidate = path.posix.join(directory, 'node_modules', name)
            if (path.posix.basename(directory) !== 'node_modules' && packages[candidate]) return candidate
            if (!directory) return undefined
            const parent = path.posix.dirname(directory)
            directory = parent === '.' ? '' : parent
        }
    }
    function visit(key) {
        if (selected[key]) return
        const entry = packages[key]
        selected[key] = entry
        const dependencies = { ...entry.dependencies, ...entry.optionalDependencies, ...entry.peerDependencies }
        for (const name of Object.keys(dependencies).sort()) {
            const dependency = resolve(name, key)
            if (dependency) visit(dependency)
            else if (entry.dependencies?.[name] && !entry.optionalDependencies?.[name]) {
                throw new Error(`Missing locked generation dependency: ${name}`)
            }
        }
    }
    for (const name of ['typedoc', 'typedoc-plugin-markdown', 'typescript']) {
        const key = resolve(name)
        if (!key) throw new Error(`Missing locked generation tool: ${name}`)
        visit(key)
    }
    return Object.fromEntries(Object.keys(selected).sort().map(key => [key, selected[key]]))
}
