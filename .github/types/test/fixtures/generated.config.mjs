// Copied into the temporary test site; all executable configuration is static.
import fs from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { prepareTypeReferences } from './generate/build-types.js'
import { install } from './lib/md-api-reference.js'

const types = new URL('../node.js/types/', import.meta.url)
await prepareTypeReferences({
    generate: async () => {
        await fs.mkdir(types, { recursive: true })
        await fs.writeFile(new URL('Generated.md', types), '# Generated reference')
        await fs.writeFile(new URL('index.md', types), '# API')
    },
})

export default {
    themeConfig: { editLink: { pattern: 'https://example.org/edit/:path' } },
    markdown: { config(md) {
        md.renderer.rules.em_open = () => '<em data-configured="true">'
        install(md, { typeDirectory: fileURLToPath(types) })
    } },
}
