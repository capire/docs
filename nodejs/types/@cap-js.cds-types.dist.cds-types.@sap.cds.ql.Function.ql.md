[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / [ql](@cap-js.cds-types.dist.cds-types.@sap.cds.Namespace.ql.md) / ql

# Function: ql()

## Call Signature

```ts
function ql(query: string | Query_2): SELECT<unknown>;
```

`cds.ql` acts as a universal converter for CDS queries — callable as a tagged template,
a function accepting a CQN object, or a plain string. Also carries all query builder
classes and CXL helper functions as properties.

### Parameters

#### query

`string` \| `Query_2`

### Returns

[`SELECT`](@cap-js.cds-types.dist.cds-types.@sap.cds.ql.Class.SELECT.md)\<`unknown`\>

### Example

```ts
let q = cds.ql `SELECT from Books where ID=${201}`
let q = cds.ql ({ SELECT: { from: { ref: ['Books'] }, ... } })
const { ref, val, where, orderBy } = cds.ql
```

### See

[capire](https://cap.cloud.sap/docs/releases/2024/dec24#cdsql-enhancements)

## Call Signature

```ts
function ql(strings: TemplateStringsArray, ...params: unknown[]): SELECT<unknown>;
```

`cds.ql` acts as a universal converter for CDS queries — callable as a tagged template,
a function accepting a CQN object, or a plain string. Also carries all query builder
classes and CXL helper functions as properties.

### Parameters

#### strings

`TemplateStringsArray`

#### params

...`unknown`[]

### Returns

[`SELECT`](@cap-js.cds-types.dist.cds-types.@sap.cds.ql.Class.SELECT.md)\<`unknown`\>

### Example

```ts
let q = cds.ql `SELECT from Books where ID=${201}`
let q = cds.ql ({ SELECT: { from: { ref: ['Books'] }, ... } })
const { ref, val, where, orderBy } = cds.ql
```

### See

[capire](https://cap.cloud.sap/docs/releases/2024/dec24#cdsql-enhancements)
