[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / [csn](@cap-js.cds-types.dist.cds-types.@sap.cds.Namespace.csn.md) / struct

# Interface: struct

## Extends

- [`type`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.type.md)

## Indexable

```ts
[annotation: `@${string}`]: unknown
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

[`type`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.type.md).[`doc`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.type.md#api-doc)

***

<a id="api-elements"></a>

### elements

```ts
elements: {
[name: string]: Element;
};
```

#### Index Signature

```ts
[name: string]: Element
```

***

<a id="api-includes"></a>

### includes?

```ts
includes?: string[];
```

References to definitions to be included.
Not available after extensions have been applied.

***

<a id="api-items"></a>

### items?

```ts
items?: type;
```

#### Inherited from

[`type`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.type.md).[`items`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.type.md#api-items)

***

<a id="api-kind"></a>

### kind?

```ts
kind?: kinds;
```

#### Inherited from

[`type`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.type.md).[`kind`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.type.md#api-kind)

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
