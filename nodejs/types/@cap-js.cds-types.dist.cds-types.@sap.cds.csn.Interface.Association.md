[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / [csn](@cap-js.cds-types.dist.cds-types.@sap.cds.Namespace.csn.md) / Association

# Interface: Association

## Extends

- [`type`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.type.md)

## Indexable

```ts
[annotation: `@${string}`]: unknown
```

## Properties

<a id="api-cardinality"></a>

### cardinality?

```ts
cardinality?: {
  max?: "*" | 1;
  min?: 0 | 1;
  src?: 1;
};
```

The specified cardinality. to-one = `{max:1}`, to-many = `{max:'*'}`

#### max?

```ts
max?: "*" | 1;
```

#### min?

```ts
min?: 0 | 1;
```

#### src?

```ts
src?: 1;
```

***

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

<a id="api-items"></a>

### items?

```ts
items?: type;
```

#### Inherited from

[`type`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.type.md).[`items`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.type.md#api-items)

***

<a id="api-keys"></a>

### keys?

```ts
keys?: (ref & {
  as: string;
})[];
```

The optionally specified keys in case of managed Associations

***

<a id="api-kind"></a>

### kind?

```ts
kind?: kinds;
```

#### Inherited from

[`type`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.type.md).[`kind`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.type.md#api-kind)

***

<a id="api-on"></a>

### on?

```ts
on?: _xpr;
```

The parsed on condition in case of unmanaged Associations

***

<a id="api-target"></a>

### target

```ts
target: string;
```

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
