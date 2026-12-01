[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / Association

# Class: Association

## Extends

- `Omit`\<[`Association`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.Association.md), `"type"` \| `"items"`\>
- [`type`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.type.md)

## Extended by

- [`Composition`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Composition.md)

## Indexable

```ts
[annotation: `@${string}`]: unknown
```

## Constructors

<a id="api-constructor"></a>

### Constructor

```ts
new Association(...aspects: any[]): Association;
```

#### Parameters

##### aspects

...`any`[]

#### Returns

`Association`

#### Inherited from

[`type`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.type.md).[`constructor`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.type.md#api-constructor)

## Properties

<a id="api-_target"></a>

### \_target

```ts
_target: entity;
```

***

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

#### Inherited from

[`Association`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.Association.md).[`cardinality`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.Association.md#api-cardinality)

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

[`any_`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.any_.md).[`doc`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.any_.md#api-doc)

***

<a id="api-is2many"></a>

### is2many

```ts
is2many: boolean;
```

***

<a id="api-is2one"></a>

### is2one

```ts
is2one: boolean;
```

***

<a id="api-isassociation"></a>

### isAssociation

```ts
isAssociation: true;
```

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

<a id="api-keys"></a>

### keys?

```ts
keys?: (ref & {
  as: string;
})[];
```

The optionally specified keys in case of managed Associations

#### Inherited from

[`Association`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.Association.md).[`keys`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.Association.md#api-keys)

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

#### Inherited from

[`type`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.type.md).[`name`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.type.md#api-name)

***

<a id="api-notnull"></a>

### notNull?

```ts
notNull?: boolean;
```

#### Inherited from

[`type`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.type.md).[`notNull`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.type.md#api-notnull)

***

<a id="api-on"></a>

### on?

```ts
on?: _xpr;
```

The parsed on condition in case of unmanaged Associations

#### Inherited from

[`Association`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.Association.md).[`on`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.Association.md#api-on)

***

<a id="api-target"></a>

### target

```ts
target: string;
```

#### Inherited from

[`Association`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.Association.md).[`target`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.Association.md#api-target)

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

[`type`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.type.md).[`type`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.type.md#api-type)

***

<a id="api-virtual"></a>

### virtual?

```ts
virtual?: boolean;
```

#### Inherited from

[`type`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.type.md).[`virtual`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.type.md#api-virtual)
