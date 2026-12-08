// The base path for the site
const base =  process.env.GH_BASE || '/docs/'

// Construct vitepress config object...
import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'
import languages from './languages/index.ts'
import playground from './lib/cds-playground/index.js'
import { slugify } from './lib/slugify.ts'
import { Menu } from './menu.js'
import { prepareTypeReferences } from '../.github/types/generate/build-types.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const codeGrSharedScript = readFileSync(resolve(__dirname, './lib/code-groups/shared.js'),'utf-8').replace(/^export\s+/gm, '')
const codeGrRestoreScript = readFileSync(resolve(__dirname, './lib/code-groups/restoreCodeGroupPreferences.js'),'utf-8').replace('__CODE_GROUP_SHARED__', codeGrSharedScript)

const config = defineConfig({

  title: 'capire',
  titleTemplate: ':title | capire', // for the window title
  description: 'Documentation for SAP Cloud Application Programming Model',

  base,
  cleanUrls: true,
  lastUpdated: true,
  ignoreDeadLinks: true, // TODO enable again to fix links from here to internal content

  srcExclude: [
    '**/.github/**',
    '**/README.md',
    '**/LICENSE.md',
    '**/CONTRIBUTING.md',
    '**/CODE_OF_CONDUCT.md',
    '**/redirects.md',
    '**/menu.md',
    '**/_menu.md',
    '**/-*.md',
    '**/internal.md',
    '**/FIXME.md',
  ],

  markdown: {
    languages,
    toc: {
      level: [2,3]
    },
    anchor: {
      // VS Code-compatible GitHub-style slugifier (mirrors markdown-language-features/src/slugify.ts)
      slugify,
    },
    container: { // Doesn't seem to work yet
      infoLabel: 'Info',
      noteLabel: 'Note',
      tipLabel: 'Tip',
      warningLabel: 'Warning',
      dangerLabel: 'Danger!',
      cautionLabel: 'Caution!',
      importantLabel: 'Important!',
      detailsLabel: 'Details'
    }
 },

  themeConfig: {
    logo: '/logos/cap.svg',
    outline: [2,3],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/capire/docs' }
    ],
    editLink: {
      pattern: 'https://github.com/capire/docs/edit/main/:path'
    },
    footer: {
      message: `
        <a href="https://www.sap.com/about/legal/impressum.html" target="_blank">Legal Disclosure</a> |
        <a href="https://www.sap.com/corporate/en/legal/terms-of-use.html" target="_blank">Terms of Use</a> |
        <a href="${base}resources/privacy">Privacy</a> |
        <a href="${base}resources/cookies">Cookies</a>`,
      copyright: `Copyright © 2019-${new Date().getFullYear()} SAP SE`
    },
    externalLinkIcon: true,
  },

  head: [
    ['meta', { name: 'theme-color', content: '#db8b0b' }],
    ['meta', { 'http-equiv': 'Content-Security-Policy', content: "script-src 'self' https://www.capire-matomo.cloud.sap 'unsafe-inline' 'unsafe-eval'; worker-src 'self' blob:" }],
    ['link', { rel: 'icon', href: base+'favicon.ico' }],
    ['link', { rel: 'shortcut icon', href: base+'favicon.ico' }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: base+'logos/cap.png' }],
    // Inline script to restore impl-variant selection immediately (before first paint)
    ['script', { id: 'check-impl-variant' }, `{const p=new URLSearchParams(location.search),v=p.get('impl-variant')||localStorage.getItem('impl-variant');if(v)document.documentElement.classList.add(v)}`],
    // Inline script to restore code group tab preferences (before Vue hydration)
    ['script', {}, codeGrRestoreScript]
  ],

  vite: {
    plugins: [...playground.plugins()],
    build: {
      chunkSizeWarningLimit: 6000, // chunk for local search index dominates
    },
    // cds-worker.js is constructed with `type: 'module'`; match that at build time so its
    // dynamic import('@sap/cds') is emitted as native ESM instead of an iife require() shim
    worker: {
      format: 'es',
      rolldownOptions: { output: { keepNames: true, } },
      // Vite doesn't reuse the main `plugins` array for worker bundles; without vite-plugin-cds's
      // node()/cap() here, the worker build misses their Node built-in shims (e.g. lazify's module.require)
      plugins: () => [...playground.plugins()],
    },
    css: {
      preprocessorOptions: {
        scss: {
          silenceDeprecations: [
            'legacy-js-api', // to avoid 'Deprecation Warning: The legacy JS API...', see https://github.com/vitejs/vite/issues/18164
            'global-builtin'
          ]
        }
      }
    }
  },
})
export { config as sharedConfig }
export default config



// -----------------------------------------------------------------------------------------------

// Add rewrites
import rewrites from './rewrites.js'
config.rewrites = rewrites

// Read menu from local menu.md, but only if we run standalone, not embeded as @external
if (process.cwd() === dirname(__dirname)) {
  const menu = await Menu.from ('./menu.md', rewrites)
  config.themeConfig.sidebar = menu.items
  config.themeConfig.nav = menu.navbar
}

// Add custom capire info to the theme config
const siteURL = new URL(process.env.SITE_HOSTNAME || 'http://localhost:4173/docs/')
if (!siteURL.pathname.endsWith('/'))  siteURL.pathname += '/'
config.themeConfig.capire = {
  versions: {
    java_services: '5.2.0',
    java_cds4j: '5.2.0',
    cloud_sec_ams: '3.8.1'
  },
  gotoLinks: [],
  siteURL
}

// Add meta tag to prevent indexing of preview deployments
if (process.env.VITE_CAPIRE_PREVIEW) {
  config.head.push(['meta', { name: 'robots', content: 'noindex,nofollow' }])
}

// Add link to survey
if (process.env.NODE_ENV !== 'production') {
  // open in VS Code
  const home = resolve(__dirname, '..')
  let href = 'vscode://' + join('file', home, encodeURIComponent('${filePath}')).replaceAll(/\\/g, '/').replace('@external/', '')
  config.themeConfig.capire.gotoLinks.push({ href, key: 'o', name: 'VS Code' })
}

// Add search options
config.themeConfig.search = {
  provider: 'local',
  options: {
    miniSearch: {
      options: {
        tokenize: text => text.split( /[\n\r #%*,=/:;?[\]{}()&]+/u ), // simplified charset: removed [-_.@] and non-english chars (diacritics etc.)
        processTerm: (term, fieldName) => {
          term = term.trim().toLowerCase().replace(/^\.+/, '').replace(/\.+$/, '')
          const stopWords = ['frontmatter', '$frontmatter.description', 'and', 'about', 'but', 'now', 'the', 'with', 'you']
          if (term.length < 2 || stopWords.includes(term))  return false

          if (fieldName === 'text') {
            // as we don't tokenize along . to keep expressions like `cds.requires.db`, split and add the single parts as extra terms
            const parts = term.split('.')
            if (parts.length > 1) {
              const newTerms = [term, ...parts].filter(t => t.length >= 2).filter(t => !stopWords.includes(t))
              return newTerms
            }
          }
          return term
        },
      },
      searchOptions: {
        combineWith: 'AND',
        fuzzy: false, // produces too many bad results, like 'watch' finds 'patch' or 'batch'
        // @ts-ignore
        boostDocument: (documentId, term, storedFields) => {
          // downrate matches in archives, changelogs etc.
          if (documentId.match(/\/archive|changelog|old-mtx-apis|java\/multitenancy/)) return -5

          // downrate Java matches if Node is toggled and vice versa
          const toggled = localStorage.getItem('impl-variant')
          const titles = storedFields?.titles.filter(t => !!t).map(t => t.toLowerCase())
          if (toggled === 'node' && (documentId.includes('/java/')    || titles.includes('java')))    return -1
          if (toggled === 'java' && (documentId.includes('/node.js/') || titles.includes('node.js'))) return -1

          // Uprate if term appears in titles. Add bonus for higher levels (i.e. lower index)
          const titleIndex = titles.map((t, i) => t?.includes(term) ? i : -1).find(i => i>=0) ?? -1
          if (titleIndex >=0)  return 10000 - titleIndex

          return 1
        }
      }
    }
  }
}

// Add custom markdown renderers...
import { dl } from '@mdit/plugin-dl'
import * as MdLiveCode from './lib/cds-playground/md-live-code.ts'
import * as MdAttrsPropagate from './lib/md-attrs-propagate.ts'
import * as MdDiagramSvg from './lib/md-diagram-svg.ts'
import * as MdTypedModels from './lib/md-typed-models.ts'
import * as MdApiReference from './lib/md-api-reference.js'
import * as TypeSignature from './lib/type-signature.js'

config.markdown.config = md => {
  MdAttrsPropagate.install(md)
  MdTypedModels.install(md)
  MdLiveCode.install(md)
  MdDiagramSvg.install(md)
  md.use(dl)
  TypeSignature.install(md)
  MdApiReference.install(md, { base: config.base, siteURL: config.themeConfig.capire.siteURL })
}

// Add twoslash transformer to the markdown config (if requested as it slows down builds)
import { transformerTwoslash } from '@shikijs/vitepress-twoslash'
if (process.env.VITE_CAPIRE_EXTRA_ASSETS) {
  config.markdown.codeTransformers = [transformerTwoslash({
    twoslashOptions: { compilerOptions: { paths: { "@sap/cds": [MdTypedModels.cdsTypesPath()] } } }
  })],
  config.markdown.languages.push('js', 'jsx', 'ts', 'tsx')
}

// Add custom buildEnd hook
import { promises as fs } from 'node:fs'
import * as cdsMavenSite from './lib/cds-maven-site.ts'
config.buildEnd = async ({ outDir, site }) => {
  const sitemapURL = new URL(config.themeConfig.capire.siteURL.href)
  sitemapURL.pathname = join(sitemapURL.pathname, 'sitemap.xml')
  console.debug('✓ writing robots.txt with sitemap URL', sitemapURL.href) // eslint-disable-line no-console
  const robots = (await fs.readFile(resolve(__dirname, 'robots.txt'))).toString().replace('{{SITEMAP}}', sitemapURL.href)
  await fs.writeFile(join(outDir, 'robots.txt'), robots)

  // disabled by default to avoid online fetches during local build
  if (process.env.VITE_CAPIRE_EXTRA_ASSETS) {
    await cdsMavenSite.copySiteAssets(join(outDir, 'java/assets/cds-maven-plugin-site'), site)
  }
}

// VitePress sets production mode before loading config and discovering pages.
// Keep the default export an object: the internal site extends it directly.
await prepareTypeReferences()
