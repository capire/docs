// Tests release cooldowns, transitive dependency checks, and regeneration planning.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import fs from 'node:fs/promises'
import path from 'node:path'
import os from 'node:os'
import { sourceUpdates, checkNewDependencyAges, prepareUpdate } from './update-sources.js'
import { writeGeneratedState } from '../check/generated-state.js'

const now = Date.parse('2026-12-01T12:00:00Z')
const metadata = (version, hours) => ({ 'dist-tags': { latest: version }, time: { [version]: new Date(now - hours * 3600000).toISOString() } })

test('release selection enforces cooldowns, allows zero, and never downgrades', async () => {
    const dependencies = { source: '1.0.0' }
    const select = (version, hours, cooldownDays = 3) => sourceUpdates(dependencies, { lookup: async () => metadata(version, hours), cooldownDays, now })
    assert.deepEqual(await select('2.0.0', 72), ['source@2.0.0'])
    assert.deepEqual(await select('2.0.0', 71), [])
    assert.deepEqual(await select('2.0.0', 96, 5), [])
    assert.deepEqual(await select('2.0.0', 1, 0), ['source@2.0.0'])
    assert.deepEqual(await select('0.9.0', 100), [])
    assert.deepEqual(await select('2.0.0-beta.1', 100), [])
    assert.deepEqual(await select('1.0.0', 1), [])
    await assert.rejects(select('2.0.0', 100, -1), /non-negative/)
    await assert.rejects(select('2.0.0', 100, 'invalid'), /non-negative/)
    await assert.rejects(sourceUpdates(dependencies, { lookup: async () => ({ 'dist-tags': { latest: '2.0.0' } }) }), /publication timestamp/)
    await assert.rejects(sourceUpdates(dependencies, { lookup: async () => { throw new Error('registry unavailable') } }), /registry unavailable/)
})

test('new transitive releases must also satisfy the cooldown, including scoped packages', async () => {
    const previous = { packages: { 'node_modules/source': { version: '1.0.0' } } }
    const current = { packages: { ...previous.packages, 'node_modules/@scope/helper': { version: '2.0.0' } } }
    const options = { lookup: async name => { assert.equal(name, '@scope/helper'); return metadata('2.0.0', 1) }, now }
    await assert.rejects(checkNewDependencyAges(previous, current, options), /less than 3 days/)
    await checkNewDependencyAges(previous, current, { ...options, cooldownDays: 0 })
    await checkNewDependencyAges(previous, current, { lookup: async () => metadata('2.0.0', 72), now })
    await assert.rejects(checkNewDependencyAges(previous, current, { lookup: async () => ({}) }), /publication timestamp/)
})

test('current versions can still trigger stale or forced regeneration without installing sources', async t => {
    const root = await fs.mkdtemp(path.join(process.env.TYPES_TEST_TMPDIR ?? os.tmpdir(), 'source-update-plan-'))
    t.after(() => fs.rm(root, { recursive: true, force: true }))
    const types = path.join(root, '.github/types')
    await fs.mkdir(types, { recursive: true })
    await fs.mkdir(path.join(root, 'nodejs/types'), { recursive: true })
    await fs.writeFile(path.join(types, 'package.json'), JSON.stringify({ dependencies: { source: '1.0.0' } }))
    await fs.writeFile(path.join(types, 'package-lock.json'), JSON.stringify({ packages: { 'node_modules/source': { version: '1.0.0' } } }))
    await fs.writeFile(path.join(root, 'package-lock.json'), JSON.stringify({ packages: Object.fromEntries(['typedoc', 'typedoc-plugin-markdown', 'typescript'].map(name => [`node_modules/${name}`, { version: '1.0.0' }])) }))
    await fs.writeFile(path.join(root, 'nodejs/types/index.md'), '# API\n')
    const options = { lookup: async () => metadata('1.0.0', 100), install: async () => { assert.fail('Unchanged sources must not be installed') } }
    assert.equal((await prepareUpdate(root, options)).needsGeneration, true)
    await writeGeneratedState(root)
    assert.equal((await prepareUpdate(root, options)).needsGeneration, false)
    assert.equal((await prepareUpdate(root, { ...options, force: true })).needsGeneration, true)
    await fs.appendFile(path.join(root, 'nodejs/types/index.md'), 'manual edit\n')
    assert.equal((await prepareUpdate(root, options)).needsGeneration, true)
    const updateOptions = {
        lookup: async () => ({ 'dist-tags': { latest: '2.0.0' }, time: { '2.0.0': '2020-01-01T00:00:00Z' } }),
        install: async (directory, updates) => {
            assert.equal(directory, types)
            assert.deepEqual(updates, ['source@2.0.0'])
            await fs.writeFile(path.join(types, 'package.json'), JSON.stringify({ dependencies: { source: '2.0.0' } }))
            await fs.writeFile(path.join(types, 'package-lock.json'), JSON.stringify({ packages: { 'node_modules/source': { version: '2.0.0' } } }))
        },
    }
    const update = await prepareUpdate(root, updateOptions)
    assert.deepEqual(update.updates, ['source@2.0.0'])
    assert.equal(update.needsGeneration, true)
})
