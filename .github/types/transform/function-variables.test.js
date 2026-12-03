// Tests function-variable presentation without changing source declarations or references.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

test('function-valued variables render as functions without altering declarations', async t => {
    const directory = await fs.mkdtemp(path.join(process.env.TYPES_TEST_TMPDIR ?? os.tmpdir(), 'function-variable-display-'))
    t.after(() => fs.rm(directory, { recursive: true, force: true }))
    const source = path.join(directory, 'fixture.ts')
    const code = `
/** Callable documentation. */
export declare const generic: <T extends { id: string } = { id: string }>(items: readonly T[], limit?: number, ...extra: string[]) => Promise<T[]>;
export declare let lambda: (a: number, b: number) => number;
export const arrow = (a: number, b: number): number => a + b;
export let expression = function (a: number, b: number): number { return a + b };
export declare const overloaded: { (value: string): string; (value: number): number };
export declare const withProperties: { (value: number): number; helper: string };
export declare const constructor: new () => { id: string };
export declare const count: number;
export type Handler = (value: number) => number;
export declare const aliased: Handler;
/** @see {@link lambda} */
export declare function usesLambda(value: typeof lambda): number;
`
    await fs.writeFile(source, code)
    const tsconfig = path.join(directory, 'tsconfig.json')
    await fs.writeFile(tsconfig, JSON.stringify({ files: [source], compilerOptions: { target: 'esnext', skipLibCheck: true } }))
    const configURL = new URL('../typedoc.json', import.meta.url)
    const config = JSON.parse(await fs.readFile(configURL, 'utf8'))
    const out = path.join(directory, 'out')
    const options = path.join(directory, 'typedoc.json')
    await fs.writeFile(options, JSON.stringify({
        ...config, tsconfig, basePath: directory, entryPoints: [source], out,
        plugin: config.plugin.map(name => name.startsWith('.') ? fileURLToPath(new URL(name, configURL)) : name),
    }))
    await promisify(execFile)(process.execPath, [
        fileURLToPath(new URL('./bin/typedoc', import.meta.resolve('typedoc/package.json'))), '--options', options,
    ])
    assert.equal(await fs.readFile(source, 'utf8'), code)
    for (const name of ['generic', 'lambda', 'arrow', 'expression', 'overloaded']) {
        const markdown = await fs.readFile(path.join(out, `Function.${name}.md`), 'utf8')
        assert.match(markdown, new RegExp(`function ${name}(?:<|\\()`))
        assert(!markdown.includes(`const ${name}:`))
    }
    const generic = await fs.readFile(path.join(out, 'Function.generic.md'), 'utf8')
    assert(generic.includes('T extends'))
    assert(generic.includes('readonly T[]'))
    assert(generic.includes('limit?: number'))
    assert(generic.includes('...extra: string[]'))
    assert(generic.includes('Promise<T[]>'))
    assert(generic.includes('Callable documentation.'))
    const overloads = await fs.readFile(path.join(out, 'Function.overloaded.md'), 'utf8')
    assert.match(overloads, /function overloaded\(value: string\): string/)
    assert.match(overloads, /function overloaded\(value: number\): number/)
    for (const name of ['withProperties', 'constructor', 'count', 'aliased']) {
        await fs.access(path.join(out, `Variable.${name}.md`))
    }
    const references = await fs.readFile(path.join(out, 'Function.usesLambda.md'), 'utf8')
    assert(references.includes('Function.lambda.md'))
})
