import { fileURLToPath } from 'node:url'
import { prepareTypeReferences } from './generate/build-types.js'
import { install } from './lib/md-api-reference.js'

await prepareTypeReferences({ generate: async () => {} })
export default {
    markdown: { config: md => install(md, {
        typeDirectory: fileURLToPath(new URL('../node.js/types/', import.meta.url)),
    }) },
}
