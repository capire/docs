// Tests included heading/range selection, source locations, and safe include traversal.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { createMarkdownRenderer } from 'vitepress'
import { expandGuide } from './guide-includes.js'

test('includes headings and ranges as data, skips examples, and rejects cycles', async t => {
    const root = await fs.mkdtemp(path.join(process.env.TYPES_TEST_TMPDIR ?? os.tmpdir(), 'guide-include-check-'))
    t.after(() => fs.rm(root, { recursive: true, force: true }))
    const md = await createMarkdownRenderer(root)
    const file = path.join(root, 'guide.md')
    await fs.writeFile(path.join(root, 'part.md'), '# First\n[first](/nodejs/types/first)\n# Second\n[second](/nodejs/types/second)\n')
    const source = '<!-- @include: ./part.md#second -->\n\n```md\n<!-- @include: ./missing.md -->\n```\n'
    const result = await expandGuide(source, file, md, root)
    assert(result.markdown.includes('[second]'))
    assert(!result.markdown.includes('[first]'))
    assert.equal(result.origins[0].line, 4)
    await fs.writeFile(path.join(root, 'cycle.md'), '<!-- @include: ./cycle.md -->\n')
    await assert.rejects(expandGuide('<!-- @include: ./cycle.md -->', file, md, root), /Circular/)
    await assert.rejects(expandGuide('<!-- @include: ./part.md{99,100} -->', file, md, root), /Invalid.*range/)
    await fs.writeFile(path.join(root, 'regions.md'), '<!-- #region outer -->\n<!-- #region inner -->\ninside\n<!-- #endregion -->\nafter\n<!-- #endregion -->\nexcluded\n')
    const region = await expandGuide('<!-- @include: ./regions.md#outer -->', file, md, root)
    assert(region.markdown.includes('after'))
    assert(!region.markdown.includes('excluded'))
})
