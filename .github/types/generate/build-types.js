// Generates type pages before build-time discovery, while keeping dev mode generation-free.
import { fileURLToPath } from 'node:url'
import { generateTypes } from './update-types.js'
import { validateTypeLinks } from '../check/run-check.js'

const ROOT = fileURLToPath(new URL('../../..', import.meta.url))

export function withTypeReferences(config, { root = ROOT, generate = generateTypes, validate = validateTypeLinks } = {}) {
    const complete = {
        ...config,
        async transformPageData(page, context) {
            const result = await config.transformPageData?.(page, context)
            if (/(?:^|\/)nodejs\/types\//.test((page.relativePath ?? page.filePath ?? '').replaceAll('\\', '/'))) {
                page.frontmatter.editLink = false
                if (result?.frontmatter) return { ...result, frontmatter: { ...result.frontmatter, editLink: false } }
            }
            return result
        },
    }
    return async ({ command }) => {
        if (command === 'build') {
            await generate()
            await validate(root, undefined, { requireGenerated: true })
            return complete
        }
        // Type pages are deliberately absent on a clean dev checkout. Do not
        // suppress their validation in production, where generation has run.
        const ignore = config.ignoreDeadLinks
        return {
            ...complete,
            ignoreDeadLinks: ignore === true ? true : [
                ...(Array.isArray(ignore) ? ignore : []),
                ...(ignore === 'localhostLinks' ? [url => /^https?:\/\/localhost(?:[:/]|$)/.test(url)] : []),
                url => /(?:^|\/)nodejs\/types(?:\/|$)/.test(url),
            ],
        }
    }
}
