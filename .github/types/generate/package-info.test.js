// Verifies package/version labels with disabled source links and mixed declaration/JS inputs.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

test('detail pages display the correct installed source package and version', async t => {
    const root = await fs.mkdtemp(path.join(process.env.TYPES_TEST_TMPDIR ?? os.tmpdir(), 'package-reference-info-'))
    t.after(() => fs.rm(root, { recursive: true, force: true }))
    const modules = path.join(root, 'node_modules')
    const entries = []
    for (const [name, version, filename, source] of [
        ['@fixture/types', '1.2.3', 'index.d.ts', 'export declare const serve: (name: string) => number;\nexport interface Service { name: string }\n'],
        ['@fixture/dk', '4.5.6', 'index.js', '/** Build a task. @param {string} task */\nexport function build(task) { return task }\n'],
    ]) {
        const directory = path.join(modules, name)
        await fs.mkdir(directory, { recursive: true })
        await fs.writeFile(path.join(directory, 'package.json'), JSON.stringify({ name, version }))
        await fs.writeFile(path.join(directory, filename), source)
        entries.push(path.join(directory, filename))
    }
    const tsconfig = path.join(root, 'tsconfig.json')
    await fs.writeFile(tsconfig, JSON.stringify({ files: entries, compilerOptions: { allowJs: true, skipLibCheck: true } }))
    const configURL = new URL('../typedoc.json', import.meta.url)
    const config = JSON.parse(await fs.readFile(configURL, 'utf8'))
    const out = path.join(root, 'output')
    const options = path.join(root, 'typedoc.json')
    await fs.writeFile(options, JSON.stringify({
        ...config, entryPoints: entries, basePath: modules, tsconfig, out,
        plugin: config.plugin.map(name => name.startsWith('.') ? fileURLToPath(new URL(name, configURL)) : name),
    }))
    await promisify(execFile)(process.execPath, [
        fileURLToPath(new URL('./bin/typedoc', import.meta.resolve('typedoc/package.json'))), '--options', options,
    ])
    const files = await fs.readdir(out)
    const serve = await fs.readFile(path.join(out, files.find(file => file.endsWith('Function.serve.md'))), 'utf8')
    const build = await fs.readFile(path.join(out, files.find(file => file.endsWith('Function.build.md'))), 'utf8')
    assert(serve.includes('**Package:** `@fixture/types` · **Version:** `1.2.3`'))
    assert(build.includes('**Package:** `@fixture/dk` · **Version:** `4.5.6`'))
    for (const file of files.filter(file => file.endsWith('.md') && file !== 'index.md')) {
        assert((await fs.readFile(path.join(out, file), 'utf8')).startsWith('**Package:**'), file)
    }
})
