// Prepares references while production config loads, preserving the shared object export.
import { generateTypes } from './update-types.js'

export function isTypeBuild(nodeEnv, args) {
    return nodeEnv === 'production' && !args.some(arg => ['dev', 'serve', 'preview'].includes(arg))
}

export async function prepareTypeReferences({
    nodeEnv = process.env.NODE_ENV,
    args = process.argv.slice(2),
    generate = generateTypes,
} = {}) {
    if (!isTypeBuild(nodeEnv, args)) return
    await generate()
}
