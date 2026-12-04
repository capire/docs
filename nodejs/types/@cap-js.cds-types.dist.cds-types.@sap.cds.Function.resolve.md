[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / resolve

# Function: resolve()

```ts
function resolve(files: string | string[]): string[] | undefined;
```

Resolves given file or module name(s) to an array of absolute file names.
Uses Node's `require.resolve` internally with the following additions:
- relative names are resolved relative to the current working directory instead of the current JavaScript module; hence, use __dirname if you want to find or load models relative to the current module.
- if no file extension is given, `.csn` and `.cds` will be appended in that order.

## Parameters

### files

`string` \| `string`[]

The file or module name(s) of a model or a folder containing models. Specify `'*'` to fetch moels from default locations, i.e. `[ 'db/', 'srv/', 'app/' ]`

## Returns

`string`[] \| `undefined`

An array of absolute file names or `undefined` if none could be resolved.
