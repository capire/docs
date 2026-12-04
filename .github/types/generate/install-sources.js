// Installs locked source packages from npm without executing lifecycle scripts.
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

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
