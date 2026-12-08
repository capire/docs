// Prepares references while production config loads, preserving the shared object export.
import path from 'node:path'
import { generateTypes } from './update-types.js'
import { validateTypeLinks } from '../check/run-check.js'

export function isTypeBuild(nodeEnv, args) {
    return nodeEnv === 'production' && !args.some(arg => ['dev', 'serve', 'preview'].includes(arg))
}

export async function prepareTypeReferences({
    nodeEnv = process.env.NODE_ENV,
    args = process.argv.slice(2),
    root,
    generate = generateTypes,
    validate = validateTypeLinks,
} = {}) {
    if (!isTypeBuild(nodeEnv, args)) return
    const build = args.indexOf('build')
    const target = build >= 0 ? args[build + 1] : undefined
    const siteRoot = root ?? path.resolve(target && !target.startsWith('-') ? target : '.')
    await generate()
    await validate(siteRoot)
}
