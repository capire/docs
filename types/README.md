# Node.js type reference

`npm run docs:build` runs the reference tests, downloads the pinned packages, and
generates Markdown in `nodejs/types/` before building VitePress. Generation alone
is available through `npm run types:generate`; tests through `npm run test:types`.

`packages.json` records the reviewed versions, tarball URLs, and SHA-512 hashes.
Downloads must match their hashes before extraction. Update this manifest through
reviewed changes; matching a hash identifies bytes, not a trustworthy publisher.

TypeDoc reads the published `cds-types` declaration entry point and the `cds-dk`
build JavaScript/JSDoc entry points in `typedoc.json`. Package files retain their
original contents and layout. No declaration transforms or Markdown fixups are
used. Supporting declarations remain available for relative imports.

## Links and previews

The reference lives under `/nodejs/types/`, without a sidebar entry. A guide can
include `<TypeScriptReference class="ignore-header" href="/nodejs/types/..." />`
in a heading. Hover or keyboard focus previews the generated signature; clicking
opens the reference and Escape dismisses the preview.

Previews render escaped Shiki tokens, not HTML. Full signatures use fenced
TypeScript code. Native TypeDoc options expand parameters/objects, flatten paths
to avoid VitePress excluding `dist/`, and provide stable `api-` heading anchors.

## Untrusted input

- Extraction rejects traversal paths, links, and special files; archives and
  extracted contents are size-limited. Package identity and typings paths are checked.
- TypeDoc include/document directives, media copying, and source imports outside
  the package/dependency trees are refused. TypeScript may read a referenced file
  while constructing its program, but rejected files are not published.
- Reference HTML is sanitized before SFC extraction and after async highlighting,
  then rendered inside `v-pre`. Only validated highlighting colors survive.
  Images, file includes/snippets, live-code metadata, and Twoslash are disabled.
- Regression tests exercise scripts, Vue expressions, unsafe URLs/CSS, and file
  leakage through real TypeDoc and VitePress builds.

This protects the input boundary, not the toolchain itself. Keep dependency and
artifact updates reviewed, and do not expose unrelated secrets to docs builds.
