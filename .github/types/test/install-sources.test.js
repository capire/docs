// Tests safe npm installation and generation's installed-source preconditions.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { installSources } from '../generate/install-sources.js'
import { readSourcePackages } from '../generate/update-types.js'

const exec = promisify(execFile)

test('locked source installation does not execute package lifecycle scripts', { timeout: 60000 }, async t => {
    const directory = await fs.mkdtemp(path.join(process.env.TYPES_TEST_TMPDIR ?? os.tmpdir(), 'npm-source-security-'))
    t.after(() => fs.rm(directory, { recursive: true, force: true }))
    const fixture = path.join(directory, 'fixture')
    const marker = path.join(directory, 'lifecycle-script-executed')
    await fs.mkdir(fixture)
    const hook = new URL('./fixtures/lifecycle-hook.cjs', import.meta.url)
    await fs.cp(hook, path.join(fixture, 'hook.cjs'))
    await fs.writeFile(path.join(fixture, 'package.json'), JSON.stringify({
        name: 'untrusted-types-fixture', version: '1.0.0',
        scripts: { prepare: 'node hook.cjs', preinstall: 'node hook.cjs', install: 'node hook.cjs', postinstall: 'node hook.cjs' },
    }))
    const npm = async (args, cwd) => {
        const cli = process.env.npm_execpath
        const env = { ...process.env, npm_config_ignore_scripts: 'false', TYPES_TEST_MARKER: marker }
        delete env.npm_config_workspace
        delete env.npm_config_workspaces
        return exec(cli ? process.execPath : 'npm', cli ? [cli, ...args] : args,
            { cwd, env })
    }
    const packed = await npm(['pack', '--json', '--ignore-scripts', '--pack-destination', directory], fixture)
    const filename = JSON.parse(packed.stdout)[0].filename
    await fs.cp(hook, path.join(directory, 'hook.cjs'))
    await fs.writeFile(path.join(directory, 'package.json'), JSON.stringify({
        name: 'source-install-test', private: true,
        dependencies: { 'untrusted-types-fixture': `file:${filename}` },
        scripts: { postinstall: 'node hook.cjs' },
    }))
    await npm(['install', '--package-lock-only', '--ignore-scripts', '--workspaces=false', '--no-audit', '--no-fund'], directory)
    const previous = process.env.TYPES_TEST_MARKER
    process.env.TYPES_TEST_MARKER = marker
    t.after(() => { if (previous === undefined) delete process.env.TYPES_TEST_MARKER; else process.env.TYPES_TEST_MARKER = previous })
    await installSources(directory)
    await fs.access(path.join(directory, 'node_modules/untrusted-types-fixture/hook.cjs'))
    await assert.rejects(fs.access(marker), { code: 'ENOENT' })
})

test('generation requires matching installed sources without installing or rewriting manifests', async t => {
    const directory = await fs.mkdtemp(path.join(process.env.TYPES_TEST_TMPDIR ?? os.tmpdir(), 'installed-type-sources-'))
    t.after(() => fs.rm(directory, { recursive: true, force: true }))
    await fs.mkdir(path.join(directory, 'node_modules/source'), { recursive: true })
    const declaration = { dependencies: { source: '1.0.0' } }
    await fs.writeFile(path.join(directory, 'package.json'), JSON.stringify(declaration))
    await fs.writeFile(path.join(directory, 'node_modules/source/package.json'), JSON.stringify({ version: '1.0.0' }))
    assert.equal((await readSourcePackages(directory)).source.metadata.version, '1.0.0')
    await fs.unlink(path.join(directory, 'node_modules/source/package.json'))
    await assert.rejects(readSourcePackages(directory), /not installed.*types:install/)
    await fs.writeFile(path.join(directory, 'node_modules/source/package.json'), JSON.stringify({ version: '2.0.0' }))
    await assert.rejects(readSourcePackages(directory), /does not match.*types:install/)
    assert.deepEqual(JSON.parse(await fs.readFile(path.join(directory, 'package.json'), 'utf8')), declaration)
})
