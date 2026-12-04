[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / QueryAPI

# Class: QueryAPI

## Extended by

- [`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md)

## Constructors

<a id="api-constructor"></a>

### Constructor

```ts
new QueryAPI(): QueryAPI;
```

#### Returns

`QueryAPI`

## Properties

<a id="api-create"></a>

### create

```ts
create: {
  <T>(entity: T, key?: any): INSERT<T>;
  <T>(entity: string | Definition_2, key?: any): INSERT<T>;
};
```

#### Call Signature

```ts
<T extends ArrayConstructable<any>>(entity: T, key?: any): INSERT<T>;
```

##### Type Parameters

###### T

`T` *extends* `ArrayConstructable`\<`any`\>

##### Parameters

###### entity

`T`

###### key?

`any`

##### Returns

[`INSERT`](@cap-js.cds-types.dist.cds-types.@sap.cds.ql.Class.INSERT.md)\<`T`\>

#### Call Signature

```ts
<T>(entity: string | Definition_2, key?: any): INSERT<T>;
```

##### Type Parameters

###### T

`T`

##### Parameters

###### entity

`string` \| `Definition_2`

###### key?

`any`

##### Returns

[`INSERT`](@cap-js.cds-types.dist.cds-types.@sap.cds.ql.Class.INSERT.md)\<`T`\>

#### See

[docs](https://cap.cloud.sap/docs/node.js/core-services#crud-style-api)

***

<a id="api-insert"></a>

### insert

```ts
insert: {
  <T>(data: T): INSERT<T>;
  <T>(data: object | object[]): INSERT<T>;
};
```

#### Call Signature

```ts
<T extends ArrayConstructable<any>>(data: T): INSERT<T>;
```

##### Type Parameters

###### T

`T` *extends* `ArrayConstructable`\<`any`\>

##### Parameters

###### data

`T`

##### Returns

[`INSERT`](@cap-js.cds-types.dist.cds-types.@sap.cds.ql.Class.INSERT.md)\<`T`\>

#### Call Signature

```ts
<T>(data: object | object[]): INSERT<T>;
```

##### Type Parameters

###### T

`T`

##### Parameters

###### data

`object` \| `object`[]

##### Returns

[`INSERT`](@cap-js.cds-types.dist.cds-types.@sap.cds.ql.Class.INSERT.md)\<`T`\>

#### See

[docs](https://cap.cloud.sap/docs/node.js/core-services#crud-style-api)

***

<a id="api-read"></a>

### read

```ts
read: {
  <T>(entity: T, key?: any): Awaitable<SELECT<T, SELECT_from>, InstanceType<T>>;
  <T>(entity: string | Definition_2, key?: any): SELECT<T>;
  (entity: ref, key?: any): SELECT<unknown>;
  (strings: TemplateStringsArray, ...params: unknown[]): SELECT<unknown>;
};
```

#### Call Signature

```ts
<T extends ArrayConstructable<any>>(entity: T, key?: any): Awaitable<SELECT<T, SELECT_from>, InstanceType<T>>;
```

##### Type Parameters

###### T

`T` *extends* `ArrayConstructable`\<`any`\>

##### Parameters

###### entity

`T`

###### key?

`any`

##### Returns

`Awaitable`\<[`SELECT`](@cap-js.cds-types.dist.cds-types.@sap.cds.ql.Class.SELECT.md)\<`T`, `SELECT_from`\>, `InstanceType`\<`T`\>\>

#### Call Signature

```ts
<T>(entity: string | Definition_2, key?: any): SELECT<T>;
```

##### Type Parameters

###### T

`T`

##### Parameters

###### entity

`string` \| `Definition_2`

###### key?

`any`

##### Returns

[`SELECT`](@cap-js.cds-types.dist.cds-types.@sap.cds.ql.Class.SELECT.md)\<`T`\>

#### Call Signature

```ts
(entity: ref, key?: any): SELECT<unknown>;
```

##### Parameters

###### entity

`ref`

###### key?

`any`

##### Returns

[`SELECT`](@cap-js.cds-types.dist.cds-types.@sap.cds.ql.Class.SELECT.md)\<`unknown`\>

#### Call Signature

```ts
(strings: TemplateStringsArray, ...params: unknown[]): SELECT<unknown>;
```

##### Parameters

###### strings

`TemplateStringsArray`

###### params

...`unknown`[]

##### Returns

[`SELECT`](@cap-js.cds-types.dist.cds-types.@sap.cds.ql.Class.SELECT.md)\<`unknown`\>

##### See

[capire](https://cap.cloud.sap/docs/releases/2024/dec24#cdsql-enhancements)

#### See

[docs](https://cap.cloud.sap/docs/node.js/core-services#crud-style-api)

***

<a id="api-run"></a>

### run

```ts
run: {
  <T>(query: ConstructedQuery<T>): Promise<T extends ArrayConstructable<any> ? InstanceType<T> : T extends any[] ? T : T | null | undefined>;
  <T>(query: ConstructedQuery<T>[]): Promise<(T extends ArrayConstructable<any> ? InstanceType<T> : T extends any[] ? T : T)[]>;
  (query: Query_2): Promise<any>;
  (query: string, args?: object | any[]): Promise<any>;
  (strings: TemplateStringsArray, ...params: unknown[]): Promise<any>;
};
```

#### Call Signature

```ts
<T>(query: ConstructedQuery<T>): Promise<T extends ArrayConstructable<any> ? InstanceType<T> : T extends any[] ? T : T | null | undefined>;
```

##### Type Parameters

###### T

`T`

##### Parameters

###### query

[`ConstructedQuery`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.ConstructedQuery.md)\<`T`\>

##### Returns

`Promise`\<`T` *extends* `ArrayConstructable`\<`any`\> ? `InstanceType`\<`T`\> : `T` *extends* `any`[] ? `T` : `T` \| `null` \| `undefined`\>

#### Call Signature

```ts
<T>(query: ConstructedQuery<T>[]): Promise<(T extends ArrayConstructable<any> ? InstanceType<T> : T extends any[] ? T : T)[]>;
```

##### Type Parameters

###### T

`T`

##### Parameters

###### query

[`ConstructedQuery`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.ConstructedQuery.md)\<`T`\>[]

##### Returns

`Promise`\<(`T` *extends* `ArrayConstructable`\<`any`\> ? `InstanceType`\<`T`\> : `T` *extends* `any`[] ? `T` : `T`)[]\>

#### Call Signature

```ts
(query: Query_2): Promise<any>;
```

##### Parameters

###### query

`Query_2`

##### Returns

`Promise`\<`any`\>

#### Call Signature

```ts
(query: string, args?: object | any[]): Promise<any>;
```

##### Parameters

###### query

`string`

###### args?

`object` \| `any`[]

##### Returns

`Promise`\<`any`\>

#### Call Signature

```ts
(strings: TemplateStringsArray, ...params: unknown[]): Promise<any>;
```

##### Parameters

###### strings

`TemplateStringsArray`

###### params

...`unknown`[]

##### Returns

`Promise`\<`any`\>

##### See

[capire](https://cap.cloud.sap/docs/releases/2024/dec24#cdsql-enhancements)

#### See

[docs](https://cap.cloud.sap/docs/node.js/core-services#crud-style-api)

***

<a id="api-stream"></a>

### stream

```ts
stream: {
  (column: string): {
  from(entity: string | Definition_2): {
     where(filter: any): ReadableStream<any>;
  };
};
  (query: Query_2): Promise<ReadableStream<any>>;
};
```

#### Call Signature

```ts
(column: string): {
  from(entity: string | Definition_2): {
     where(filter: any): ReadableStream<any>;
  };
};
```

##### Parameters

###### column

`string`

##### Returns

```ts
{
  from(entity: string | Definition_2): {
     where(filter: any): ReadableStream<any>;
  };
}
```

###### from()

```ts
from(entity: string | Definition_2): {
  where(filter: any): ReadableStream<any>;
};
```

###### Parameters

###### entity

`string` \| `Definition_2`

###### Returns

```ts
{
  where(filter: any): ReadableStream<any>;
}
```

###### where()

```ts
where(filter: any): ReadableStream<any>;
```

###### Parameters

###### filter

`any`

###### Returns

`ReadableStream`\<`any`\>

#### Call Signature

```ts
(query: Query_2): Promise<ReadableStream<any>>;
```

##### Parameters

###### query

`Query_2`

##### Returns

`Promise`\<`ReadableStream`\<`any`\>\>

#### See

[docs](https://cap.cloud.sap/docs/node.js/core-services#srv-stream-column)

***

<a id="api-transaction"></a>

### ~~transaction~~

```ts
transaction: {
  <T>(fn: (tx: Transaction) => T): Promise<Awaited<T>>;
  (context?: object): Transaction;
  <T>(context: object, fn: (tx: Transaction) => T): Promise<Awaited<T>>;
};
```

#### Call Signature

```ts
<T>(fn: (tx: Transaction) => T): Promise<Awaited<T>>;
```

##### Type Parameters

###### T

`T`

##### Parameters

###### fn

(`tx`: [`Transaction`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.Transaction.md)) => `T`

##### Returns

`Promise`\<`Awaited`\<`T`\>\>

#### Call Signature

```ts
(context?: object): Transaction;
```

##### Parameters

###### context?

`object`

##### Returns

[`Transaction`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.Transaction.md)

#### Call Signature

```ts
<T>(context: object, fn: (tx: Transaction) => T): Promise<Awaited<T>>;
```

##### Type Parameters

###### T

`T`

##### Parameters

###### context

`object`

###### fn

(`tx`: [`Transaction`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.Transaction.md)) => `T`

##### Returns

`Promise`\<`Awaited`\<`T`\>\>

#### Deprecated

use [QueryAPI.tx](#api-tx) instead

***

<a id="api-tx"></a>

### tx

```ts
tx: {
  <T>(fn: (tx: Transaction) => T): Promise<Awaited<T>>;
  (context?: object): Transaction;
  <T>(context: object, fn: (tx: Transaction) => T): Promise<Awaited<T>>;
};
```

#### Call Signature

```ts
<T>(fn: (tx: Transaction) => T): Promise<Awaited<T>>;
```

##### Type Parameters

###### T

`T`

##### Parameters

###### fn

(`tx`: [`Transaction`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.Transaction.md)) => `T`

##### Returns

`Promise`\<`Awaited`\<`T`\>\>

#### Call Signature

```ts
(context?: object): Transaction;
```

##### Parameters

###### context?

`object`

##### Returns

[`Transaction`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.Transaction.md)

#### Call Signature

```ts
<T>(context: object, fn: (tx: Transaction) => T): Promise<Awaited<T>>;
```

##### Type Parameters

###### T

`T`

##### Parameters

###### context

`object`

###### fn

(`tx`: [`Transaction`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.Transaction.md)) => `T`

##### Returns

`Promise`\<`Awaited`\<`T`\>\>

***

<a id="api-update"></a>

### update

```ts
update: {
  <T>(entity: T, key?: any): UPDATE<T>;
  <T>(entity: string | Definition_2, key?: any): UPDATE<T>;
};
```

#### Call Signature

```ts
<T extends ArrayConstructable<any>>(entity: T, key?: any): UPDATE<T>;
```

##### Type Parameters

###### T

`T` *extends* `ArrayConstructable`\<`any`\>

##### Parameters

###### entity

`T`

###### key?

`any`

##### Returns

[`UPDATE`](@cap-js.cds-types.dist.cds-types.@sap.cds.ql.Class.UPDATE.md)\<`T`\>

#### Call Signature

```ts
<T>(entity: string | Definition_2, key?: any): UPDATE<T>;
```

##### Type Parameters

###### T

`T`

##### Parameters

###### entity

`string` \| `Definition_2`

###### key?

`any`

##### Returns

[`UPDATE`](@cap-js.cds-types.dist.cds-types.@sap.cds.ql.Class.UPDATE.md)\<`T`\>

#### See

[docs](https://cap.cloud.sap/docs/node.js/core-services#crud-style-api)

***

<a id="api-upsert"></a>

### upsert

```ts
upsert: {
  <T>(data: T): UPSERT<T>;
  <T>(data: object | object[]): UPSERT<T>;
};
```

#### Call Signature

```ts
<T extends ArrayConstructable<any>>(data: T): UPSERT<T>;
```

##### Type Parameters

###### T

`T` *extends* `ArrayConstructable`\<`any`\>

##### Parameters

###### data

`T`

##### Returns

[`UPSERT`](@cap-js.cds-types.dist.cds-types.@sap.cds.ql.Class.UPSERT.md)\<`T`\>

#### Call Signature

```ts
<T>(data: object | object[]): UPSERT<T>;
```

##### Type Parameters

###### T

`T`

##### Parameters

###### data

`object` \| `object`[]

##### Returns

[`UPSERT`](@cap-js.cds-types.dist.cds-types.@sap.cds.ql.Class.UPSERT.md)\<`T`\>

#### See

[docs](https://cap.cloud.sap/docs/node.js/core-services#crud-style-api)

## Methods

<a id="api-delete"></a>

### delete()

```ts
delete<T>(entity: string | Definition_2, key?: any): DELETE<T>;
```

#### Type Parameters

<a id="api-t"></a>

##### T

`T`

#### Parameters

##### entity

`string` \| `Definition_2`

##### key?

`any`

#### Returns

[`DELETE`](@cap-js.cds-types.dist.cds-types.@sap.cds.ql.Class.DELETE.md)\<`T`\>

#### See

[docs](https://cap.cloud.sap/docs/node.js/core-services#crud-style-api)

***

<a id="api-foreach"></a>

### foreach()

```ts
foreach(query: Query_2, callback: (row: object) => void): this;
```

#### Parameters

##### query

`Query_2`

##### callback

(`row`: `object`) => `void`

#### Returns

`this`

#### See

[docs](https://cap.cloud.sap/docs/node.js/core-services#srv-foreach-entity)
