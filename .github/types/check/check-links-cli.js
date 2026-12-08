// Runs guide-to-type link checks, deferring missing build artifacts unless required.
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { reportTypeLinks } from './check-links.js'

try {
    // This command inspects sources, not a production build. In particular,
    // loading shared config here must not recursively generate references.
    process.env.NODE_ENV = 'development'
    const { values, positionals } = parseArgs({ options: {
        'require-generated': { type: 'boolean' },
        'reference-directory': { type: 'string' },
    }, allowPositionals: true })
    await reportTypeLinks(path.resolve(positionals[0] ?? fileURLToPath(new URL('../../..', import.meta.url))), values['reference-directory'], { requireGenerated: values['require-generated'] })
} catch (error) {
    console.error(error.message) // eslint-disable-line no-console
    process.exitCode = 1
}
