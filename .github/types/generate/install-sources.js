// Installs locked source packages from npm without executing lifecycle scripts.
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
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
