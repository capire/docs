// Runs source-link validation separately so it cannot alter VitePress's build renderer.
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { fileURLToPath } from 'node:url'

const exec = promisify(execFile)

export async function validateTypeLinks(root, referenceDirectory) {
    const args = [fileURLToPath(new URL('check-links-cli.js', import.meta.url)), root, '--require-generated']
    if (referenceDirectory) args.push('--reference-directory', referenceDirectory)
    const { stdout, stderr } = await exec(process.execPath, args, {
        maxBuffer: 10 * 1024 * 1024,
        env: { ...process.env, NODE_ENV: 'development' },
    })
    if (stdout) process.stdout.write(stdout)
    if (stderr) process.stderr.write(stderr)
}
