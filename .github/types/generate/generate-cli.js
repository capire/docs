// Forces regeneration from pinned source versions without updating those versions.
import { generateTypes } from './update-types.js'

try { await generateTypes({ force: true }) } catch (error) {
    console.error(error.message) // eslint-disable-line no-console
    if (error.stdout) process.stdout.write(error.stdout)
    if (error.stderr) process.stderr.write(error.stderr)
    process.exitCode = typeof error.code === 'number' ? error.code : 1
}
