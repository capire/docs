import type { MarkdownRenderer } from 'vitepress'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { dirname, isAbsolute, join, relative, resolve, sep } from 'node:path'
import { existsSync, realpathSync, statSync } from 'node:fs'

type mdItEnv = { frontmatter: Record<string, any>, path: string, realPath?: string }
const modelOut = '@cds-models'

/**
 * A markdown renderer that runs cds-typer for all code fences in .md pages configured
 * with `typedModels` frontmatter entries.
 *
 * 1. Runs cds-typer for each `typedModels` path
 * 2. Replaces `%typedModels:...:resolved%` strings with the resolved typer model,
 *    e.g. `%typedModels:${modelKey}:resolved%` -> `tools/assets/bookshop/@cds-models/*`
 *
 * It's implemented as a Markdown renderer because the whole Shiki/Twoslash renderer runs there.
 */
export function install(md: MarkdownRenderer) {
  const fence = md.renderer.rules.fence
  md.renderer.rules.fence = (tokens, idx, options, env, ...args) => {
    const mdEnv = env as mdItEnv | undefined
    const typedModels: unknown = mdEnv?.frontmatter?.typedModels
    if (mdEnv && typedModels !== undefined) {
      if (!typedModels || typeof typedModels !== 'object' || Array.isArray(typedModels)) {
        throw new Error('typedModels frontmatter must be a map of relative directory paths.')
      }
      const mdDir = dirname(mdEnv.realPath ?? mdEnv.path) // realPath is only set if Vitepress path rewrites are in place
      // Validate every entry before running any compiler.
      const models = Object.entries(typedModels).map(([modelKey, modelPath]) =>
        [modelKey, resolveTypedModelPath(mdDir, modelPath)] as const)
      const cdsPath = cdsTypesPath()
      for (const [modelKey, srcDir] of models) {
        runTyper(srcDir, modelOut)

        const resPath = resolvedImportPath(srcDir, modelOut)
        tokens[idx].content = tokens[idx].content
          .replaceAll(`%typedModels:${modelKey}:resolved%`, resPath)
          .replaceAll(`%sap_cds:resolved%`, cdsPath)
      }
    }

    return fence!(tokens, idx, options, env, ...args)
  }
}

export function resolveTypedModelPath(mdDir: string, modelPath: unknown, siteRoot = process.cwd()) {
  // Allow existing ../../@external/... references, but no shell syntax or absolute paths.
  if (typeof modelPath !== 'string' || !/^[\w@./-]+$/.test(modelPath) || isAbsolute(modelPath)) {
    throw new Error('Invalid typedModels path. Use a relative directory path containing only letters, digits, _, @, ., / or -.')
  }
  const root = realpathSync(siteRoot)
  const srcDir = resolve(mdDir, modelPath)
  const withinSite = (path: string) => {
    const rel = relative(root, path)
    return rel !== '..' && !rel.startsWith('..' + sep) && !isAbsolute(rel)
  }
  if (!withinSite(srcDir)) throw new Error(`typedModels path '${modelPath}' must stay inside the site tree.`)
  if (!existsSync(srcDir)) throw new Error(`${srcDir} does not exist. Check the '${modelPath}' path in frontmatter.`)
  const realSrcDir = realpathSync(srcDir)
  if (!withinSite(realSrcDir)) throw new Error(`typedModels path '${modelPath}' must stay inside the site tree.`)
  if (!statSync(realSrcDir).isDirectory()) throw new Error(`typedModels path '${modelPath}' must be a directory.`)
  return realSrcDir
}

export function cdsTypesPath() {
  const path = fileURLToPath(import.meta.resolve!('@cap-js/cds-types/package.json'))
  return resolve(path, '..').replace(/\\/g, '/')
}

function resolvedImportPath(srcDir: string, modelOut: string) {
  // make resolved path relative - tsc seems to have problems with absolute Windows paths (C:\...)
  let resolvedPath = relative(process.cwd(), srcDir)
  // also make it a local import path, starting with ./ and replacing Windows \
  resolvedPath = join(resolvedPath, modelOut, '*').replace(/\\/g, '/')
  return resolvedPath.startsWith('.') ? resolvedPath : './'+resolvedPath
}

function runTyper(srcDir:string, out:string) {
  const outPath = resolve(srcDir, out)
  // If target dir exists, stop here. Delta compilation is done through cds-typer in VS Code.
  if (existsSync(outPath)) return

  const label = '✓ running cds-typer in ' + relative(process.cwd(), srcDir)
  console.time(label)
  execFileSync('npm', ['exec', '--prefix', srcDir, '--', 'cds-typer', '*', '--outputDirectory', out], {cwd: srcDir, shell: false})
  console.timeEnd(label)
}
