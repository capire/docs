// Installs the manually pinned source dependencies into the isolated node_modules.
import { fileURLToPath } from 'node:url'
import { installSources } from './install-sources.js'

try {
    const { stdout, stderr } = await installSources(fileURLToPath(new URL('..', import.meta.url)))
    if (stdout) process.stdout.write(stdout)
    if (stderr) process.stderr.write(stderr)
} catch (error) {
    console.error(error.message) // eslint-disable-line no-console
    process.exitCode = 1
}
