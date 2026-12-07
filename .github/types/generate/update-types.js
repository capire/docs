// Generates build-time reference Markdown from locked npm sources, reusing a valid cache.
import fs from 'node:fs/promises'
import path from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { ensureSources } from './install-sources.js'
import { validateTypeLinks } from '../check/run-check.js'
import { checkGeneratedState, writeGeneratedState } from '../check/generated-state.js'
import { publishOutput } from './publish-output.js'

const exec = promisify(execFile)
const TYPES = fileURLToPath(new URL('..', import.meta.url))
const ROOT = fileURLToPath(new URL('../../..', import.meta.url))
const sources = createRequire(new URL('../package.json', import.meta.url))
const configPath = path.join(TYPES, 'typedoc.json')
export async function generateTypes({ force = false } = {}) {
    if (!force) {
        try {
            await checkGeneratedState(ROOT)
            return { cached: true }
        } catch { /* Missing or stale cache: regenerate from the locked sources. */ }
    }
    const config = JSON.parse(await fs.readFile(configPath, 'utf8'))
    // npm's lockfile handles version/integrity checking and extraction. Source
    // packages are installed separately so their lifecycle scripts stay disabled.
    const installed = await ensureSources(TYPES)
    if (installed.stdout) process.stdout.write(installed.stdout)
    if (installed.stderr) process.stderr.write(installed.stderr)

    const metadataPath = sources.resolve('@cap-js/cds-types/package.json')
    const packageDir = path.dirname(metadataPath)
    const metadata = JSON.parse(await fs.readFile(metadataPath, 'utf8'))
    const declaration = path.resolve(packageDir, metadata.types ?? metadata.typings ?? 'index.d.ts')
    const relative = path.relative(packageDir, declaration)
    if (relative.startsWith('..') || path.isAbsolute(relative)) throw new Error('Typings must stay inside the package')

    await publishOutput(path.resolve(TYPES, config.out), path.join(TYPES, '.temp'), async output => {
        const { stdout, stderr } = await exec(process.execPath, [
            fileURLToPath(new URL('./bin/typedoc', import.meta.resolve('typedoc/package.json'))),
            '--options', configPath,
            '--out', output,
            '--entryPoints', declaration, ...config.entryPoints.map(entry => path.resolve(TYPES, entry)),
        ], { maxBuffer: 10 * 1024 * 1024 })
        if (stdout) process.stdout.write(stdout)
        if (stderr) process.stderr.write(stderr)
        await validateTypeLinks(ROOT, output)
        await writeGeneratedState(ROOT, output)
    })
    return { cached: false }
}
