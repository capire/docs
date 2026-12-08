// Installs locked source packages from npm without executing lifecycle scripts.
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const exec = promisify(execFile)

export function installSources(directory) {
    const args = ['ci', '--prefix', directory, '--ignore-scripts', '--workspaces=false', '--no-audit', '--no-fund']
    const npm = process.env.npm_execpath
    const env = { ...process.env }
    delete env.npm_config_workspace
    delete env.npm_config_workspaces
    return exec(npm ? process.execPath : 'npm', npm ? [npm, ...args] : args,
        { cwd: directory, env, maxBuffer: 10 * 1024 * 1024 })
}

export async function ensureSources(directory, install = installSources) {
    const declared = JSON.parse(await fs.readFile(path.join(directory, 'package.json'), 'utf8')).dependencies
    const locked = JSON.parse(await fs.readFile(path.join(directory, 'package-lock.json'), 'utf8')).packages
    for (const [name, version] of Object.entries(declared)) {
        if (locked[`node_modules/${name}`]?.version !== version) {
            throw new Error(`Source version/lockfile mismatch for ${name}. Update the source lockfile before building.`)
        }
    }
    try {
        const installed = JSON.parse(await fs.readFile(path.join(directory, 'node_modules/.package-lock.json'), 'utf8')).packages
        for (const [key, entry] of Object.entries(locked)) {
            if (!key) continue
            if (!installed[key] && entry.optional) continue
            if (['version', 'resolved', 'integrity'].some(field => installed[key]?.[field] !== entry[field])) {
                return install(directory)
            }
        }
        for (const name of Object.keys(declared)) {
            const metadata = JSON.parse(await fs.readFile(path.join(directory, 'node_modules', name, 'package.json'), 'utf8'))
            if (metadata.version !== declared[name]) return install(directory)
        }
        return { stdout: '', stderr: '' }
    } catch {
        return install(directory)
    }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    try {
        const { stdout, stderr } = await installSources(fileURLToPath(new URL('..', import.meta.url)))
        if (stdout) process.stdout.write(stdout)
        if (stderr) process.stderr.write(stderr)
    } catch (error) {
        console.error(error.message) // eslint-disable-line no-console
        process.exitCode = 1
    }
}
