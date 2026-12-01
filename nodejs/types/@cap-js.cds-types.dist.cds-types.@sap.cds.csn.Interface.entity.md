[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / [csn](@cap-js.cds-types.dist.cds-types.@sap.cds.Namespace.csn.md) / entity

# Interface: entity

## Extends

- `Omit`\<[`struct`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.struct.md), `"elements"`\>

## Indexable

```ts
[key: `@${string}`]: unknown
```

## Properties

<a id="api-doc"></a>

### doc?

```ts
doc?: string;
```

only available when compiled with docs:true

#### See

[capire docs](https://cap.cloud.sap/docs/cds/cdl#comments)

#### Inherited from

[`any_`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.any_.md).[`doc`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.any_.md#api-doc)

***

<a id="api-drafts"></a>

### drafts?

```ts
drafts?: entity_2;
```

***

<a id="api-elements"></a>

### elements

```ts
elements: EntityElements;
```

Elements of entities may have additional qualifiers

***

<a id="api-includes"></a>

### includes?

```ts
includes?: string[];
```

References to definitions to be included.
Not available after extensions have been applied.

#### Inherited from

[`struct`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.struct.md).[`includes`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.struct.md#api-includes)

***

<a id="api-items"></a>

### items?

```ts
items?: type;
```

#### Inherited from

[`type`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.type.md).[`items`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.type.md#api-items)

***

<a id="api-keys"></a>

### keys

```ts
keys: {
[name: string]: Definition;
};
```

#### Index Signature

```ts
[name: string]: Definition
```

***

<a id="api-kind"></a>

### kind?

```ts
kind?: kinds;
```

#### Inherited from

[`any_`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.any_.md).[`kind`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.any_.md#api-kind)

***

<a id="api-query"></a>

### query?

```ts
query?: SELECT;
```

Entities with a query signify a view

***

<a id="api-type"></a>

### type?

```ts
type?: 
  | "cds.Boolean"
  | "cds.UUID"
  | "cds.String"
  | "cds.LargeString"
  | "cds.Binary"
  | "cds.LargeBinary"
  | "cds.Vector"
  | "cds.Integer"
  | "cds.UInt8"
  | "cds.Int16"
  | "cds.Int32"
  | "cds.Int64"
  | "cds.Double"
  | "cds.Decimal"
  | "cds.Date"
  | "cds.Time"
  | "cds.DateTime"
  | "cds.Timestamp"
  | "cds.Association"
  | "cds.Composition"
  | "cds.Map"
| string & Record<never, never>;
```

#### Inherited from

[`type`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.type.md).[`type`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.type.md#api-type)
