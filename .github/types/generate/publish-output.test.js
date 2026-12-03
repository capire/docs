// Tests transactional generation, validation failures, and publication rollback.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import fs from 'node:fs/promises'
import path from 'node:path'
import os from 'node:os'
import { publishOutput } from './publish-output.js'

test('failed generation or publication preserves existing output; success replaces it', async t => {
    const root = await fs.mkdtemp(path.join(process.env.TYPES_TEST_TMPDIR ?? os.tmpdir(), 'publish-references-'))
    t.after(() => fs.rm(root, { recursive: true, force: true }))
    const destination = path.join(root, 'output')
    const temporary = path.join(root, '.temp')
    await fs.mkdir(destination)
    await fs.writeFile(path.join(destination, 'old.md'), 'old output')
    await assert.rejects(publishOutput(destination, temporary, async staged => {
        await fs.writeFile(path.join(staged, 'new.md'), 'partial output')
        throw new Error('conversion or validation failed')
    }), /failed/)
    assert.equal(await fs.readFile(path.join(destination, 'old.md'), 'utf8'), 'old output')
    await assert.rejects(publishOutput(destination, temporary, staged => fs.rm(staged, { recursive: true })), /ENOENT/)
    assert.equal(await fs.readFile(path.join(destination, 'old.md'), 'utf8'), 'old output')
    await publishOutput(destination, temporary, staged => fs.writeFile(path.join(staged, 'new.md'), 'complete output'))
    assert.equal(await fs.readFile(path.join(destination, 'new.md'), 'utf8'), 'complete output')
    await assert.rejects(fs.access(path.join(destination, 'old.md')))
    assert.deepEqual(await fs.readdir(temporary), [])
})
