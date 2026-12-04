[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / get

# Function: get()

```ts
function get(files: string | string[], o?: _options): Promise<CSN>;
```

Loads and parses models from the specified files.
Uses `cds.resolve` to fetch the respective models.
Essentially a shortcut for `cds.compile.to.csn(files)`

## Parameters

### files

`string` \| `string`[]

filenames of models or if folder containing models

### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

## Returns

`Promise`\<[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)\>
