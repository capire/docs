[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / entity

# Class: entity

## Extends

- `Omit`\<[`entity`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.entity.md), `"elements"` \| `"items"` \| `"keys"` \| `"drafts"`\>
- [`struct`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.struct.md)\<`"entity"`\>

## Indexable

```ts
[annotation: `@${string}`]: unknown
```

## Constructors

<a id="api-constructor"></a>

### Constructor

```ts
new entity(...aspects: any[]): entity;
```

#### Parameters

##### aspects

...`any`[]

#### Returns

`entity`

#### Inherited from

[`struct`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.struct.md).[`constructor`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.struct.md#api-constructor)

## Properties

<a id="api-actions"></a>

### actions

```ts
actions: Definitions<action>;
```

***

<a id="api-associations"></a>

### associations

```ts
associations: Definitions<Association>;
```

***

<a id="api-compositions"></a>

### compositions

```ts
compositions: Definitions<Composition>;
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

[`any_`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.any_.md).[`doc`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.any_.md#api-doc)

***

<a id="api-drafts"></a>

### drafts?

```ts
drafts?: entity;
```

***

<a id="api-elements"></a>

### elements

```ts
elements: Definitions<type<"type">>;
```

#### Inherited from

[`struct`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.struct.md).[`elements`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.struct.md#api-elements)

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

<a id="api-is_entity"></a>

### is\_entity

```ts
is_entity: true;
```

***

<a id="api-is_struct"></a>

### is\_struct

```ts
is_struct: true;
```

#### Inherited from

[`struct`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.struct.md).[`is_struct`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.struct.md#api-is_struct)

***

<a id="api-items"></a>

### items?

```ts
items?: type<"type">;
```

#### Inherited from

[`struct`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.struct.md).[`items`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.struct.md#api-items)

***

<a id="api-key"></a>

### key?

```ts
key?: boolean;
```

#### Inherited from

[`struct`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.struct.md).[`key`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.struct.md#api-key)

***

<a id="api-keys"></a>

### keys

```ts
keys: Definitions<type<"type">>;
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

#### Inherited from

[`struct`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.struct.md).[`name`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.struct.md#api-name)

***

<a id="api-notnull"></a>

### notNull?

```ts
notNull?: boolean;
```

#### Inherited from

[`struct`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.struct.md).[`notNull`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.struct.md#api-notnull)

***

<a id="api-query"></a>

### query?

```ts
query?: SELECT;
```

Entities with a query signify a view

#### Inherited from

[`entity`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.entity.md).[`query`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.entity.md#api-query)

***

<a id="api-texts"></a>

### texts?

```ts
texts?: entity;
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

#### Inherited from

[`struct`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.struct.md).[`virtual`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.struct.md#api-virtual)
