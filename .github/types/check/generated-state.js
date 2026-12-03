// Records and verifies the source versions and checksums of committed type references.
import fs from 'node:fs/promises'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'

const MANIFEST = 'nodejs/types/.generated.json'
const REGENERATE = 'Run npm run types:generate and commit nodejs/types/.'

async function filesIn(directory) {
    const files = []
    for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
        if (entry.name === 'node_modules') continue
        const file = path.join(directory, entry.name)
        if (entry.isDirectory()) files.push(...await filesIn(file))
        else if (entry.isFile()) files.push(file)
    }
    return files.sort()
}

async function digest(root, files) {
    const hash = createHash('sha256')
    for (const file of [...files].sort()) {
        const content = (await fs.readFile(file, 'utf8')).replace(/\r\n/g, '\n')
        hash.update(JSON.stringify([path.relative(root, file).split(path.sep).join('/'), content]))
    }
    return hash.digest('hex')
}

export async function generatedState(root) {
    const types = path.join(root, '.github/types')
    const declared = JSON.parse(await fs.readFile(path.join(types, 'package.json'), 'utf8')).dependencies
    const locked = JSON.parse(await fs.readFile(path.join(types, 'package-lock.json'), 'utf8')).packages
    const versions = {}
    for (const name of Object.keys(declared).sort()) {
        const version = locked[`node_modules/${name}`]?.version
        if (version !== declared[name]) throw new Error(`Source version/lockfile mismatch for ${name}. Update the lockfile. ${REGENERATE}`)
        versions[name] = version
    }
    // Include generator/configuration changes and the locked documentation
    // toolchain, not just package versions. Never read installed source files.
    const inputs = (await filesIn(types)).filter(file => {
        const name = path.basename(file)
        return !name.endsWith('.test.js') && name !== 'check-links.js'
            && (/\.(?:js|json)$/.test(name) || name === '.npmrc')
    })
    inputs.push(path.join(root, 'package-lock.json'))
    const output = (await filesIn(path.join(root, 'nodejs/types'))).filter(file => file.endsWith('.md'))
    if (!output.length) throw new Error(`No generated type references found. ${REGENERATE}`)
    return {
        schemaVersion: 1,
        notice: 'GENERATED DIRECTORY — do not edit Markdown manually. Run npm run types:generate.',
        sourceVersions: versions,
        inputsSha256: await digest(root, inputs),
        markdownSha256: await digest(root, output),
    }
}

export async function writeGeneratedState(root) {
    const state = await generatedState(root)
    await fs.writeFile(path.join(root, MANIFEST), JSON.stringify(state, null, 2) + '\n')
}

export async function checkGeneratedState(root) {
    let stored
    try {
        stored = JSON.parse(await fs.readFile(path.join(root, MANIFEST), 'utf8'))
    } catch {
        throw new Error(`Generated type-reference manifest is missing or invalid. ${REGENERATE}`)
    }
    const current = await generatedState(root)
    if (stored.schemaVersion !== current.schemaVersion
        || JSON.stringify(stored.sourceVersions) !== JSON.stringify(current.sourceVersions)
        || stored.inputsSha256 !== current.inputsSha256) {
        throw new Error(`Generated type references are stale: source versions, generator, or toolchain changed. ${REGENERATE}`)
    }
    if (stored.markdownSha256 !== current.markdownSha256) {
        throw new Error(`Generated Markdown was changed, added, or removed without regeneration. ${REGENERATE}`)
    }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    try {
        await checkGeneratedState(fileURLToPath(new URL('../../..', import.meta.url)))
        console.log('Committed type references match their source versions and generation inputs.') // eslint-disable-line no-console
    } catch (error) {
        console.error(error.message) // eslint-disable-line no-console
        process.exitCode = 1
    }
}
