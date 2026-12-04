[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / array

# Class: array

## Extends

- [`type`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.type.md)\<`"type"` \| `"elements"`\>

## Indexable

```ts
[annotation: `@${string}`]: unknown
```

## Constructors

<a id="api-constructor"></a>

### Constructor

```ts
new array(...aspects: any[]): array;
```

#### Parameters

##### aspects

...`any`[]

#### Returns

`array`

#### Inherited from

[`type`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.type.md).[`constructor`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.type.md#api-constructor)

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

[`type`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.type.md).[`doc`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.type.md#api-doc)

***

<a id="api-items"></a>

### items?

```ts
items?: type<"type">;
```

#### Inherited from

[`type`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.type.md).[`items`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.type.md#api-items)

***

<a id="api-key"></a>

### key?

```ts
key?: boolean;
```

#### Inherited from

[`type`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.type.md).[`key`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.type.md#api-key)

***

<a id="api-kind"></a>

### kind?

```ts
kind?: kinds;
```

#### Inherited from

[`type`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.type.md).[`kind`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.type.md#api-kind)

***

<a id="api-name"></a>

### name

```ts
readonly name: string;
```

#### Inherited from

[`Association`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Association.md).[`name`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Association.md#api-name)

***

<a id="api-notnull"></a>

### notNull?

```ts
notNull?: boolean;
```

#### Inherited from

[`type`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.type.md).[`notNull`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.type.md#api-notnull)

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

***

<a id="api-virtual"></a>

### virtual?

```ts
virtual?: boolean;
```

#### Inherited from

[`type`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.type.md).[`virtual`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.type.md#api-virtual)
