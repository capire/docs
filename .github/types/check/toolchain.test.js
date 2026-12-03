// Tests generation-tool selection, including nested and optional dependencies.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { generationToolchain } from './toolchain.js'

test('resolves nested tool dependencies and excludes unrelated packages', () => {
    const packages = {
        'node_modules/typedoc': { dependencies: { helper: '*' }, optionalDependencies: { absent: '*' } },
        'node_modules/typedoc-plugin-markdown': { peerDependencies: { typedoc: '*' } },
        'node_modules/typescript': { version: '1' },
        'node_modules/typedoc/node_modules/helper': { version: 'nested' },
        'node_modules/helper': { version: 'unrelated' },
    }
    const selected = generationToolchain(packages)
    assert.equal(selected['node_modules/typedoc/node_modules/helper'].version, 'nested')
    assert(!selected['node_modules/helper'])
    assert.throws(() => generationToolchain({}), /Missing locked generation tool/)
})
