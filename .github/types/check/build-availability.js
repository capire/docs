// Determines whether an HTTP checker can expect locally built type-reference pages.
import { existsSync } from 'node:fs'
import path from 'node:path'

export function typePagesAvailable(base, distDirectory, exists = existsSync) {
    if (base && !['localhost', '127.0.0.1', '[::1]'].includes(new URL(base).hostname)) return true
    return exists(path.join(distDirectory, 'nodejs/types/index.html'))
}
