[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / type

# Class: type\<K *extends* [`kinds`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.TypeAlias.kinds.md) = `"type"`\>

## Extends

- `Omit`\<[`type`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.type.md), `"items"`\>
- `any__2`\<`K`\>

## Extended by

- [`array`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.array.md)
- [`Association`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Association.md)
- [`struct`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.struct.md)

## Type Parameters

<a id="api-k"></a>

### K

`K` *extends* [`kinds`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.TypeAlias.kinds.md) = `"type"`

## Indexable

```ts
[annotation: `@${string}`]: unknown
```

## Constructors

<a id="api-constructor"></a>

### Constructor

```ts
new type<K extends kinds = "type">(...aspects: any[]): type<K>;
```

#### Parameters

##### aspects

...`any`[]

#### Returns

`type`\<`K`\>

#### Inherited from

`Omit<csn.type, 'items'>.constructor`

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

<a id="api-items"></a>

### items?

```ts
items?: type<"type">;
```

***

<a id="api-key"></a>

### key?

```ts
key?: boolean;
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

<a id="api-name"></a>

### name

```ts
readonly name: string;
```

***

<a id="api-notnull"></a>

### notNull?

```ts
notNull?: boolean;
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

***

<a id="api-virtual"></a>

### virtual?

```ts
virtual?: boolean;
```
