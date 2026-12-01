[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / [ql](@cap-js.cds-types.dist.cds-types.@sap.cds.Namespace.ql.md) / INSERT

# Class: INSERT\<T\>

## Extends

- `Columns`\<`T`\>
- `InUpsert`\<`T`\>
- [`ConstructedQuery`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.ConstructedQuery.md)\<`T`\>

## Type Parameters

<a id="api-t"></a>

### T

`T`

## Properties

<a id="api-columns"></a>

### columns

```ts
columns: ((...col: KeyOfSingular<T>[]) => INSERT_3<T>) & ((col: KeyOfSingular<T>[]) => INSERT_3<T>) & ((...col: (
  | string
  | column_expr)[]) => INSERT_3<T>) & ((col: (
  | string
| column_expr)[]) => INSERT_3<T>) & TaggedTemplateQueryPart<INSERT_3<T>>;
```

#### Inherited from

`Columns.columns`

***

<a id="api-insert"></a>

### INSERT

```ts
INSERT: {
  columns: string[];
  entries: data[];
  from: SELECT;
  into: string | ref;
  rows: primitive[][];
  values: primitive[];
};
```

#### columns

```ts
columns: string[];
```

#### entries

```ts
entries: data[];
```

#### from

```ts
from: SELECT;
```

#### into

```ts
into: string | ref;
```

#### rows

```ts
rows: primitive[][];
```

#### values

```ts
values: primitive[];
```

***

<a id="api-into"></a>

### into

```ts
into: (<T>(entity: T) => this) & TaggedTemplateQueryPart<INSERT_3<T>> & ((entity: EntityDescription) => this);
```

#### Inherited from

`InUpsert.into`

***

<a id="api-into-1"></a>

### into

```ts
static into: (<T>(entity: T, ...entries: DeepPartial<SingularInstanceType<T>>[]) => INSERT_3<SingularInstanceType<T>>) & (<T>(entity: T, entries?: DeepPartial<SingularInstanceType<T>>[]) => INSERT_3<SingularInstanceType<T>>) & TaggedTemplateQueryPart<INSERT_3<unknown>> & ((entity: EntityDescription, ...entries: Entries<any>[]) => INSERT_3<any>) & ((entity: EntityDescription, entries?: Entries<any>) => INSERT_3<any>) & (<T>(entity: Constructable<T>, ...entries: DeepPartial<T>[]) => INSERT_3<T>) & (<T>(entity: Constructable<T>, entries?: DeepPartial<T>[]) => INSERT_3<T>);
```

#### Inherited from

`InUpsert.into`

## Methods

<a id="api-bind"></a>

### bind()

```ts
bind(service: Service): this;
```

#### Parameters

##### service

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md)

#### Returns

`this`

#### Inherited from

[`ConstructedQuery`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.ConstructedQuery.md).[`bind`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.ConstructedQuery.md#api-bind)

***

<a id="api-data"></a>

### data()

```ts
data(block: (e: T) => void): this;
```

#### Parameters

##### block

(`e`: `T`) => `void`

#### Returns

`this`

#### Inherited from

`InUpsert.data`

***

<a id="api-entries"></a>

### entries()

#### Call Signature

```ts
entries(...entries: DeepPartial<T>[]): this;
```

##### Parameters

###### entries

...`DeepPartial`\<`T`\>[]

##### Returns

`this`

##### Inherited from

`InUpsert.entries`

#### Call Signature

```ts
entries(entries: DeepPartial<T>[]): this;
```

##### Parameters

###### entries

`DeepPartial`\<`T`\>[]

##### Returns

`this`

##### Inherited from

`InUpsert.entries`

***

<a id="api-from"></a>

### from()

```ts
from(select: SELECT<T>): this;
```

#### Parameters

##### select

[`SELECT`](@cap-js.cds-types.dist.cds-types.@sap.cds.ql.Class.SELECT.md)\<`T`\>

#### Returns

`this`

***

<a id="api-rows"></a>

### rows()

#### Call Signature

```ts
rows(...row: (Primitive | null)[][]): this;
```

##### Parameters

###### row

...(`Primitive` \| `null`)[][]

##### Returns

`this`

##### Inherited from

`InUpsert.rows`

#### Call Signature

```ts
rows(row: (Primitive | null)[][]): this;
```

##### Parameters

###### row

(`Primitive` \| `null`)[][]

##### Returns

`this`

##### Inherited from

`InUpsert.rows`

***

<a id="api-then"></a>

### then()

```ts
then(_resolved: (x: any) => any, _rejected: (e: Error) => any): any;
```

#### Parameters

##### \_resolved

(`x`: `any`) => `any`

##### \_rejected

(`e`: `Error`) => `any`

#### Returns

`any`

#### Inherited from

[`ConstructedQuery`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.ConstructedQuery.md).[`then`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.ConstructedQuery.md#api-then)

***

<a id="api-values"></a>

### values()

#### Call Signature

```ts
values(...val: (Primitive | null)[]): this;
```

##### Parameters

###### val

...(`Primitive` \| `null`)[]

##### Returns

`this`

##### Inherited from

`InUpsert.values`

#### Call Signature

```ts
values(val: (Primitive | null)[]): this;
```

##### Parameters

###### val

(`Primitive` \| `null`)[]

##### Returns

`this`

##### Inherited from

`InUpsert.values`
