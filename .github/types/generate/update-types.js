// Generates ignored reference Markdown from the installed, locked source packages.
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

const exec = promisify(execFile)
const TYPES = fileURLToPath(new URL('..', import.meta.url))
const configPath = path.join(TYPES, 'typedoc.json')

export async function readSourcePackages(directory = TYPES) {
    const { dependencies } = JSON.parse(await fs.readFile(path.join(directory, 'package.json'), 'utf8'))
    const packages = {}
    for (const [name, version] of Object.entries(dependencies)) {
        const packageDir = path.join(directory, 'node_modules', name)
        let metadata
        try { metadata = JSON.parse(await fs.readFile(path.join(packageDir, 'package.json'), 'utf8')) } catch {
            throw new Error(`Type source ${name} is not installed. Run npm run types:install in the external documentation repository.`)
        }
        if (metadata.version !== version) throw new Error(`Type source ${name}@${metadata.version} does not match ${version}. Run npm run types:install in the external documentation repository.`)
        packages[name] = { packageDir, metadata }
    }
    return packages
}

export async function generateTypes() {
    const config = JSON.parse(await fs.readFile(configPath, 'utf8'))
    const { packageDir, metadata } = (await readSourcePackages())['@cap-js/cds-types']
    const declaration = path.resolve(packageDir, metadata.types ?? metadata.typings ?? 'index.d.ts')
    const relative = path.relative(packageDir, declaration)
    if (relative.startsWith('..') || path.isAbsolute(relative)) throw new Error('Typings must stay inside the package')

    const { stdout, stderr } = await exec(process.execPath, [
        fileURLToPath(new URL('./bin/typedoc', import.meta.resolve('typedoc/package.json'))),
        '--options', configPath,
        '--entryPoints', declaration, ...config.entryPoints.map(entry => path.resolve(TYPES, entry)),
    ], { maxBuffer: 10 * 1024 * 1024 })
    if (stdout) process.stdout.write(stdout)
    if (stderr) process.stderr.write(stderr)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    try { await generateTypes() } catch (error) {
        console.error(error.message) // eslint-disable-line no-console
        if (error.stderr) process.stderr.write(error.stderr)
        process.exitCode = 1
    }
}
