// Tests pre-build deferral without weakening checks against remote or built sites.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { typePagesAvailable } from './build-availability.js'

test('local type links are deferred until build output exists; remote links are always checked', () => {
    assert.equal(typePagesAvailable(undefined, 'dist', () => false), false)
    assert.equal(typePagesAvailable('http://localhost:5173/docs/', 'dist', () => false), false)
    assert.equal(typePagesAvailable('http://127.0.0.1:5173/docs/', 'dist', () => true), true)
    assert.equal(typePagesAvailable('https://remote.example/site/', 'dist', () => false), true)
})
