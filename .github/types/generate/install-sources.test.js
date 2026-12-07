// Verifies that source-package installation cannot run lifecycle scripts.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { ensureSources, installSources } from './install-sources.js'

const exec = promisify(execFile)

test('locked source installation does not execute package lifecycle scripts', { timeout: 60000 }, async t => {
    const directory = await fs.mkdtemp(path.join(process.env.TYPES_TEST_TMPDIR ?? os.tmpdir(), 'npm-source-security-'))
    t.after(() => fs.rm(directory, { recursive: true, force: true }))
    const fixture = path.join(directory, 'fixture')
    const marker = path.join(directory, 'lifecycle-script-executed')
    await fs.mkdir(fixture)
    const hook = `require('node:fs').writeFileSync(${JSON.stringify(marker)}, 'executed')`
    await fs.writeFile(path.join(fixture, 'hook.js'), hook)
    await fs.writeFile(path.join(fixture, 'package.json'), JSON.stringify({
        name: 'untrusted-types-fixture', version: '1.0.0',
        scripts: { prepare: 'node hook.js', preinstall: 'node hook.js', install: 'node hook.js', postinstall: 'node hook.js' },
    }))
    const npm = async (args, cwd) => {
        const cli = process.env.npm_execpath
        const env = { ...process.env, npm_config_ignore_scripts: 'false' }
        delete env.npm_config_workspace
        delete env.npm_config_workspaces
        return exec(cli ? process.execPath : 'npm', cli ? [cli, ...args] : args,
            { cwd, env })
    }
    const packed = await npm(['pack', '--json', '--ignore-scripts', '--pack-destination', directory], fixture)
    const filename = JSON.parse(packed.stdout)[0].filename
    await fs.writeFile(path.join(directory, 'hook.js'), hook)
    await fs.writeFile(path.join(directory, 'package.json'), JSON.stringify({
        name: 'source-install-test', private: true,
        dependencies: { 'untrusted-types-fixture': `file:${filename}` },
        scripts: { postinstall: 'node hook.js' },
    }))
    await npm(['install', '--package-lock-only', '--ignore-scripts', '--workspaces=false', '--no-audit', '--no-fund'], directory)
    await installSources(directory)
    await fs.access(path.join(directory, 'node_modules/untrusted-types-fixture/hook.js'))
    await assert.rejects(fs.access(marker), { code: 'ENOENT' })
})

test('builds reuse matching installed sources and never update declared versions', async t => {
    const directory = await fs.mkdtemp(path.join(process.env.TYPES_TEST_TMPDIR ?? os.tmpdir(), 'installed-type-sources-'))
    t.after(() => fs.rm(directory, { recursive: true, force: true }))
    await fs.mkdir(path.join(directory, 'node_modules/source'), { recursive: true })
    const declaration = { dependencies: { source: '1.0.0' } }
    const packages = { 'node_modules/source': { version: '1.0.0', integrity: 'reviewed' } }
    await fs.writeFile(path.join(directory, 'package.json'), JSON.stringify(declaration))
    await fs.writeFile(path.join(directory, 'package-lock.json'), JSON.stringify({ packages }))
    await fs.writeFile(path.join(directory, 'node_modules/.package-lock.json'), JSON.stringify({ packages }))
    await fs.writeFile(path.join(directory, 'node_modules/source/package.json'), JSON.stringify({ version: '1.0.0' }))
    let installations = 0
    const install = async () => { installations++; return { stdout: '', stderr: '' } }
    await ensureSources(directory, install)
    assert.equal(installations, 0)
    await fs.unlink(path.join(directory, 'node_modules/source/package.json'))
    await ensureSources(directory, install)
    assert.equal(installations, 1)
    declaration.dependencies.source = '2.0.0'
    await fs.writeFile(path.join(directory, 'package.json'), JSON.stringify(declaration))
    await assert.rejects(ensureSources(directory, install), /Update the source lockfile/)
    assert.equal(installations, 1)
})
