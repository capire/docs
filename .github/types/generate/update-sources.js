// Plans release updates, enforces dependency cooldowns, and detects stale references.
import fs from 'node:fs/promises'
import path from 'node:path'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { fileURLToPath } from 'node:url'
import { checkGeneratedState } from '../check/generated-state.js'

const exec = promisify(execFile)
const DAY = 24 * 60 * 60 * 1000

function minimumAge(days) {
    const age = Number(days) * DAY
    if (!Number.isFinite(age) || age < 0) throw new Error('cooldown_days must be a non-negative number')
    return age
}

function oldEnough(metadata, name, version, age, now) {
    if (!age) return true
    const published = Date.parse(metadata.time?.[version])
    if (!Number.isFinite(published)) throw new Error(`Missing publication timestamp for ${name}@${version}`)
    return now - published >= age
}

function newerStable(candidate, current) {
    const stable = /^\d+\.\d+\.\d+$/
    if (!stable.test(candidate) || !stable.test(current)) return false
    const a = candidate.split('.').map(Number)
    const b = current.split('.').map(Number)
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] > b[i]
    return false
}

export async function sourceUpdates(dependencies, { lookup, cooldownDays = 3, now = Date.now() }) {
    const age = minimumAge(cooldownDays)
    const updates = []
    for (const name of Object.keys(dependencies).sort()) {
        const metadata = await lookup(name)
        const latest = metadata['dist-tags']?.latest
        if (typeof latest !== 'string' || !latest) throw new Error(`No latest version for ${name}`)
        if (newerStable(latest, dependencies[name]) && oldEnough(metadata, name, latest, age, now)) {
            updates.push(`${name}@${latest}`)
        }
    }
    return updates
}

export async function checkNewDependencyAges(previous, current, { lookup, cooldownDays = 3, now = Date.now() }) {
    const age = minimumAge(cooldownDays)
    if (!age) return
    const identity = ([key, entry]) => `${key.split('node_modules/').at(-1)}@${entry.version}`
    const approved = new Set(Object.entries(previous.packages).map(identity))
    const checked = new Set()
    for (const [key, entry] of Object.entries(current.packages)) {
        if (!key.includes('node_modules/') || !entry.version || approved.has(identity([key, entry]))) continue
        const name = key.split('node_modules/').at(-1)
        const id = `${name}@${entry.version}`
        if (checked.has(id)) continue
        checked.add(id)
        if (!oldEnough(await lookup(name), name, entry.version, age, now)) {
            throw new Error(`Dependency ${id} is less than ${cooldownDays} days old; retry after its cooldown`)
        }
    }
}

export async function prepareUpdate(root, { cooldownDays = 3, force = false, lookup, install } = {}) {
    const types = path.join(root, '.github/types')
    const cache = new Map()
    const registry = async name => {
        if (!cache.has(name)) {
            cache.set(name, lookup ? lookup(name) : exec('npm', ['view', name, 'dist-tags', 'time', '--json'], {
                cwd: types, maxBuffer: 10 * 1024 * 1024,
            }).then(({ stdout }) => JSON.parse(stdout)))
        }
        return cache.get(name)
    }
    const dependencies = JSON.parse(await fs.readFile(path.join(types, 'package.json'), 'utf8')).dependencies
    const lockfile = path.join(types, 'package-lock.json')
    const previous = JSON.parse(await fs.readFile(lockfile, 'utf8'))
    const options = { lookup: registry, cooldownDays }
    const updates = await sourceUpdates(dependencies, options)
    if (updates.length) {
        if (install) await install(types, updates)
        else await exec('npm', ['install', '--prefix', types, '--ignore-scripts', '--workspaces=false',
            '--save-exact', '--no-audit', '--no-fund', ...updates], { maxBuffer: 10 * 1024 * 1024 })
        await checkNewDependencyAges(previous, JSON.parse(await fs.readFile(lockfile, 'utf8')), options)
    }
    let stale = false
    try { await checkGeneratedState(root) } catch { stale = true }
    return { updates, needsGeneration: force || stale || updates.length > 0 }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    try {
        const result = await prepareUpdate(fileURLToPath(new URL('../../..', import.meta.url)), {
            cooldownDays: process.env.COOLDOWN_DAYS ?? 3,
            force: process.env.FORCE_REGENERATE === 'true',
        })
        if (process.env.GITHUB_OUTPUT) await fs.appendFile(process.env.GITHUB_OUTPUT, `needs_generation=${result.needsGeneration}\n`)
        console.log(result) // eslint-disable-line no-console
    } catch (error) {
        console.error(error.message) // eslint-disable-line no-console
        process.exitCode = 1
    }
}
