// Generates and validates staged references before replacing committed output.
import fs from 'node:fs/promises'
import path from 'node:path'

export async function publishOutput(destination, temporaryParent, generate) {
    await fs.mkdir(temporaryParent, { recursive: true })
    const temporary = await fs.mkdtemp(path.join(temporaryParent, 'references-'))
    const staged = path.join(temporary, 'output')
    const backup = path.join(temporary, 'previous')
    let backedUp = false
    let published = false
    try {
        await fs.mkdir(staged)
        await generate(staged)
        try {
            await fs.rename(destination, backup)
            backedUp = true
        } catch (error) {
            if (error.code !== 'ENOENT') throw error
        }
        try {
            await fs.rename(staged, destination)
            published = true
        } catch (error) {
            if (backedUp) {
                await fs.rename(backup, destination)
                backedUp = false
            }
            throw error
        }
    } finally {
        // Only remove this run's owned staging/backup directory. If rollback
        // itself fails, retain the backup so a maintainer can recover it.
        if (!backedUp || published) {
            await fs.rm(temporary, { recursive: true, force: true })
        }
    }
}
