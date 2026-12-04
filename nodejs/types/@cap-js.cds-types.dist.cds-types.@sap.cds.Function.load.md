[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / load

# Function: load()

```ts
function load(files: string | string[], o?: _options): Promise<CSN>;
```

Shortcut for `cds.get(files, 'inferred')`

## Parameters

### files

`string` \| `string`[]

filenames of models or if folder containing models

### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

## Returns

`Promise`\<[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)\>
