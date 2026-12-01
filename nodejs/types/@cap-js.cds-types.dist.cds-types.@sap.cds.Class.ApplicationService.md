[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / ApplicationService

# Class: ApplicationService

Class cds.Service

## See

[capire docs](https://cap.cloud.sap/docs/node.js/core-services)

## Extends

- [`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md)

## Constructors

<a id="api-constructor"></a>

### Constructor

```ts
new ApplicationService(
   name?: string, 
   model?: CSN, 
   options?: {
  impl:   | string
     | ServiceImpl;
  kind: string;
}
): ApplicationService;
```

#### Parameters

##### name?

`string`

##### model?

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

##### options?

###### impl

  \| `string`
  \| [`ServiceImpl`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.ServiceImpl.md)

###### kind

`string`

#### Returns

`ApplicationService`

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`constructor`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-constructor)

## Properties

<a id="api-actions"></a>

### actions

```ts
actions: ModelPart<action>;
```

Provides access to the actions and functions, exposed by a service

#### See

[capire docs](https://cap.cloud.sap/docs/node.js/core-services)

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`actions`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-actions)

***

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

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`create`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-create)

***

<a id="api-delete"></a>

### delete

```ts
delete: {
  <T>(entityOrPath: target, data?: object): DELETE<T>;
  <T>(entity: T, key?: any): DELETE<T>;
  <T>(entity: string | Definition_2, key?: any): DELETE<T>;
};
```

Constructs and sends a DELETE request.

#### Call Signature

```ts
<T = any>(entityOrPath: target, data?: object): DELETE<T>;
```

##### Type Parameters

###### T

`T` = `any`

##### Parameters

###### entityOrPath

[`target`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.target.md)

###### data?

`object`

##### Returns

[`DELETE`](@cap-js.cds-types.dist.cds-types.@sap.cds.ql.Class.DELETE.md)\<`T`\>

#### Call Signature

```ts
<T extends ArrayConstructable<any>>(entity: T, key?: any): DELETE<T>;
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

[`DELETE`](@cap-js.cds-types.dist.cds-types.@sap.cds.ql.Class.DELETE.md)\<`T`\>

#### Call Signature

```ts
<T>(entity: string | Definition_2, key?: any): DELETE<T>;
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

[`DELETE`](@cap-js.cds-types.dist.cds-types.@sap.cds.ql.Class.DELETE.md)\<`T`\>

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`delete`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-delete)

***

<a id="api-emit"></a>

### emit

```ts
emit: {
  <P, R>(event: P, data: PropertiesOf<InstanceType<P>>, headers?: object): Promise<R>;
  <P, R>(event: P, data: PropertiesOf<SingularInstanceType<P>>, headers?: object): Promise<R>;
  <T>(event: event, data?: object, headers?: object): Promise<T>;
  <T>(details: {
  data?: object;
  event: event;
  headers?: object;
}): Promise<T>;
};
```

Constructs and emits an asynchronous event.

#### Call Signature

```ts
<P extends Constructable<any>, R>(
   event: P, 
   data: PropertiesOf<InstanceType<P>>, 
   headers?: object
): Promise<R>;
```

##### Type Parameters

###### P

`P` *extends* `Constructable`\<`any`\>

###### R

`R`

##### Parameters

###### event

`P`

###### data

[`PropertiesOf`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.PropertiesOf.md)\<`InstanceType`\<`P`\>\>

###### headers?

`object`

##### Returns

`Promise`\<`R`\>

#### Call Signature

```ts
<P extends ArrayConstructable<any>, R>(
   event: P, 
   data: PropertiesOf<SingularInstanceType<P>>, 
   headers?: object
): Promise<R>;
```

##### Type Parameters

###### P

`P` *extends* `ArrayConstructable`\<`any`\>

###### R

`R`

##### Parameters

###### event

`P`

###### data

[`PropertiesOf`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.PropertiesOf.md)\<`SingularInstanceType`\<`P`\>\>

###### headers?

`object`

##### Returns

`Promise`\<`R`\>

#### Call Signature

```ts
<T = any>(
   event: event, 
   data?: object, 
   headers?: object
): Promise<T>;
```

##### Type Parameters

###### T

`T` = `any`

##### Parameters

###### event

[`event`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.event.md)

###### data?

`object`

###### headers?

`object`

##### Returns

`Promise`\<`T`\>

#### Call Signature

```ts
<T = any>(details: {
  data?: object;
  event: event;
  headers?: object;
}): Promise<T>;
```

##### Type Parameters

###### T

`T` = `any`

##### Parameters

###### details

###### data?

`object`

###### event

[`event`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.event.md)

###### headers?

`object`

##### Returns

`Promise`\<`T`\>

#### See

[capire docs](https://cap.cloud.sap/docs/node.js/core-services#srv-emit-event)

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`emit`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-emit)

***

<a id="api-entities"></a>

### entities

```ts
entities: ModelPart<entity>;
```

Provides access to the entities exposed by a service

#### See

[capire docs](https://cap.cloud.sap/docs/node.js/core-services)

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`entities`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-entities)

***

<a id="api-events"></a>

### events

```ts
events: ModelPart<event>;
```

Provides access to the events declared by a service

#### See

[capire docs](https://cap.cloud.sap/docs/node.js/core-services)

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`events`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-events)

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

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`insert`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-insert)

***

<a id="api-kind"></a>

### kind

```ts
kind: string;
```

The kind of the service

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`kind`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-kind)

***

<a id="api-model"></a>

### model

```ts
model: LinkedCSN;
```

The model from which the service's definition was loaded

#### See

[capire docs](https://cap.cloud.sap/docs/node.js/core-services)

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`model`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-model)

***

<a id="api-name"></a>

### name

```ts
name: string;
```

The name of the service

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`name`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-name)

***

<a id="api-operations"></a>

### ~~operations~~

```ts
operations: ModelPart<action>;
```

#### Deprecated

use [actions](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-actions) instead
Provides access to the operations, i.e. actions and functions, exposed by a service

#### See

[capire docs](https://cap.cloud.sap/docs/node.js/core-services)

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`operations`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-operations)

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

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`read`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-read)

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

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`run`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-run)

***

<a id="api-schedule"></a>

### schedule

```ts
schedule: Send<FluentScheduling<never>>;
```

**`Alpha`**

Constructs and schedules a request for asynchronous processing.

#### See

[capire docs](https://cap.cloud.sap/docs/node.js/queue#task-scheduling)

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`schedule`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-schedule)

***

<a id="api-send"></a>

### send

```ts
send: Send;
```

Constructs and sends a synchronous request.

#### See

[capire docs](https://cap.cloud.sap/docs/node.js/core-services#srv-send-request)

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`send`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-send)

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

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`stream`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-stream)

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

use [QueryAPI.tx](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.QueryAPI.md#api-tx) instead

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`transaction`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-transaction)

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

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`tx`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-tx)

***

<a id="api-types"></a>

### types

```ts
types: ModelPart<type<"type">>;
```

Provides access to the types exposed by a service

#### See

[capire docs](https://cap.cloud.sap/docs/node.js/core-services)

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`types`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-types)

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

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`update`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-update)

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

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`upsert`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-upsert)

## Methods

<a id="api-after"></a>

### after()

#### Call Signature

```ts
after<T extends ArrayConstructable<any>>(
   event: "READ", 
   entity: T | T[], 
   handler: After<InstanceType<T>>
): this;
```

##### Type Parameters

<a id="api-t"></a>

###### T

`T` *extends* `ArrayConstructable`\<`any`\>

##### Parameters

###### event

`"READ"`

###### entity

`T` \| `T`[]

###### handler

[`After`](@cap-js.cds-types.dist.cds-types.@sap.cds.CRUDEventHandler.TypeAlias.After.md)\<`InstanceType`\<`T`\>\>

##### Returns

`this`

##### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`after`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-after)

#### Call Signature

```ts
after<T extends ArrayConstructable<any>>(
   event: "each", 
   entity: T | T[], 
   handler: After<Unwrap<T>>
): this;
```

##### Type Parameters

<a id="api-t-1"></a>

###### T

`T` *extends* `ArrayConstructable`\<`any`\>

##### Parameters

###### event

`"each"`

###### entity

`T` \| `T`[]

###### handler

[`After`](@cap-js.cds-types.dist.cds-types.@sap.cds.CRUDEventHandler.TypeAlias.After.md)\<`Unwrap`\<`T`\>\>

##### Returns

`this`

##### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`after`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-after)

#### Call Signature

```ts
after<T extends Constructable<any>>(
   event: "READ" | "each", 
   entity: T | T[], 
   handler: After<InstanceType<T>>
): this;
```

##### Type Parameters

<a id="api-t-2"></a>

###### T

`T` *extends* `Constructable`\<`any`\>

##### Parameters

###### event

`"READ"` \| `"each"`

###### entity

`T` \| `T`[]

###### handler

[`After`](@cap-js.cds-types.dist.cds-types.@sap.cds.CRUDEventHandler.TypeAlias.After.md)\<`InstanceType`\<`T`\>\>

##### Returns

`this`

##### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`after`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-after)

#### Call Signature

```ts
after<T extends ArrayConstructable<any>>(
   eve: event, 
   entity: T | T[], 
   handler: After<Unwrap<T>>
): this;
```

##### Type Parameters

<a id="api-t-3"></a>

###### T

`T` *extends* `ArrayConstructable`\<`any`\>

##### Parameters

###### eve

[`event`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.event.md)

###### entity

`T` \| `T`[]

###### handler

[`After`](@cap-js.cds-types.dist.cds-types.@sap.cds.CRUDEventHandler.TypeAlias.After.md)\<`Unwrap`\<`T`\>\>

##### Returns

`this`

##### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`after`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-after)

#### Call Signature

```ts
after<T extends Constructable<any>>(
   eve: event, 
   entity: T | T[], 
   handler: After<InstanceType<T>>
): this;
```

##### Type Parameters

<a id="api-t-4"></a>

###### T

`T` *extends* `Constructable`\<`any`\>

##### Parameters

###### eve

[`event`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.event.md)

###### entity

`T` \| `T`[]

###### handler

[`After`](@cap-js.cds-types.dist.cds-types.@sap.cds.CRUDEventHandler.TypeAlias.After.md)\<`InstanceType`\<`T`\>\>

##### Returns

`this`

##### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`after`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-after)

#### Call Signature

```ts
after<F extends CdsFunction>(
   boundAction: F, 
   service: string, 
   handler: After<F["__parameters"], void | Error | F["__returns"]>
): this;
```

##### Type Parameters

<a id="api-f"></a>

###### F

`F` *extends* [`CdsFunction`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.CdsFunction.md)

##### Parameters

###### boundAction

`F`

###### service

`string`

###### handler

[`After`](@cap-js.cds-types.dist.cds-types.@sap.cds.CRUDEventHandler.TypeAlias.After.md)\<`F`\[`"__parameters"`\], `void` \| `Error` \| `F`\[`"__returns"`\]\>

##### Returns

`this`

##### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`after`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-after)

#### Call Signature

```ts
after<F extends CdsFunction>(unboundAction: F, handler: After<F["__parameters"], void | Error | F["__returns"]>): this;
```

##### Type Parameters

<a id="api-f-1"></a>

###### F

`F` *extends* [`CdsFunction`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.CdsFunction.md)

##### Parameters

###### unboundAction

`F`

###### handler

[`After`](@cap-js.cds-types.dist.cds-types.@sap.cds.CRUDEventHandler.TypeAlias.After.md)\<`F`\[`"__parameters"`\], `void` \| `Error` \| `F`\[`"__returns"`\]\>

##### Returns

`this`

##### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`after`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-after)

#### Call Signature

```ts
after(
   eve: event, 
   entity: target, 
   handler: ResultsHandler
): this;
```

##### Parameters

###### eve

[`event`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.event.md)

###### entity

[`target`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.target.md)

###### handler

[`ResultsHandler`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.ResultsHandler.md)

##### Returns

`this`

##### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`after`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-after)

#### Call Signature

```ts
after(eve: event, handler: ResultsHandler): this;
```

##### Parameters

###### eve

[`event`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.event.md)

###### handler

[`ResultsHandler`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.ResultsHandler.md)

##### Returns

`this`

##### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`after`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-after)

***

<a id="api-before"></a>

### before()

#### Call Signature

```ts
before<F extends CdsFunction>(
   boundAction: F, 
   service: string, 
   handler: Before<F["__parameters"], void | Error | F["__returns"]>
): this;
```

##### Type Parameters

<a id="api-f-2"></a>

###### F

`F` *extends* [`CdsFunction`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.CdsFunction.md)

##### Parameters

###### boundAction

`F`

###### service

`string`

###### handler

[`Before`](@cap-js.cds-types.dist.cds-types.@sap.cds.CRUDEventHandler.TypeAlias.Before.md)\<`F`\[`"__parameters"`\], `void` \| `Error` \| `F`\[`"__returns"`\]\>

##### Returns

`this`

##### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`before`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-before)

#### Call Signature

```ts
before<F extends CdsFunction>(unboundAction: F, handler: Before<F["__parameters"], void | Error | F["__returns"]>): this;
```

##### Type Parameters

<a id="api-f-3"></a>

###### F

`F` *extends* [`CdsFunction`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.CdsFunction.md)

##### Parameters

###### unboundAction

`F`

###### handler

[`Before`](@cap-js.cds-types.dist.cds-types.@sap.cds.CRUDEventHandler.TypeAlias.Before.md)\<`F`\[`"__parameters"`\], `void` \| `Error` \| `F`\[`"__returns"`\]\>

##### Returns

`this`

##### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`before`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-before)

#### Call Signature

```ts
before<T extends ArrayConstructable<any>>(
   eve: event, 
   entity: T | T[], 
   handler: Before<Unwrap<T>>
): this;
```

##### Type Parameters

<a id="api-t-5"></a>

###### T

`T` *extends* `ArrayConstructable`\<`any`\>

##### Parameters

###### eve

[`event`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.event.md)

###### entity

`T` \| `T`[]

###### handler

[`Before`](@cap-js.cds-types.dist.cds-types.@sap.cds.CRUDEventHandler.TypeAlias.Before.md)\<`Unwrap`\<`T`\>\>

##### Returns

`this`

##### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`before`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-before)

#### Call Signature

```ts
before<T extends Constructable<any>>(
   eve: event, 
   entity: T | T[], 
   handler: Before<InstanceType<T>>
): this;
```

##### Type Parameters

<a id="api-t-6"></a>

###### T

`T` *extends* `Constructable`\<`any`\>

##### Parameters

###### eve

[`event`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.event.md)

###### entity

`T` \| `T`[]

###### handler

[`Before`](@cap-js.cds-types.dist.cds-types.@sap.cds.CRUDEventHandler.TypeAlias.Before.md)\<`InstanceType`\<`T`\>\>

##### Returns

`this`

##### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`before`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-before)

#### Call Signature

```ts
before(
   eve: event, 
   entity: target, 
   handler: EventHandler
): this;
```

##### Parameters

###### eve

[`event`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.event.md)

###### entity

[`target`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.target.md)

###### handler

[`EventHandler`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.EventHandler.md)

##### Returns

`this`

##### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`before`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-before)

#### Call Signature

```ts
before(eve: event, handler: EventHandler): this;
```

##### Parameters

###### eve

[`event`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.event.md)

###### handler

[`EventHandler`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.EventHandler.md)

##### Returns

`this`

##### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`before`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-before)

***

<a id="api-discard"></a>

### discard()

```ts
discard(draft: Constructable, keys: any[]): Promise<unknown>;
```

#### Parameters

##### draft

`Constructable`

##### keys

`any`[]

#### Returns

`Promise`\<`unknown`\>

***

<a id="api-dispatch"></a>

### dispatch()

```ts
dispatch(msg: 
  | event
  | Request<any, Record<string, any>[]>
  | event[]
| Request<any, Record<string, any>[]>[]): Promise<any>;
```

#### Parameters

##### msg

  \| [`event`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.event.md)
  \| [`Request`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Request.md)\<`any`, `Record`\<`string`, `any`\>[]\>
  \| [`event`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.event.md)[]
  \| [`Request`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Request.md)\<`any`, `Record`\<`string`, `any`\>[]\>[]

#### Returns

`Promise`\<`any`\>

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`dispatch`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-dispatch)

***

<a id="api-edit"></a>

### edit()

```ts
edit(draft: Constructable, keys: any[]): Promise<unknown>;
```

#### Parameters

##### draft

`Constructable`

##### keys

`any`[]

#### Returns

`Promise`\<`unknown`\>

***

<a id="api-flush"></a>

### flush()

```ts
flush(): Promise<void>;
```

**`Alpha`**

Triggers task processing.

#### Returns

`Promise`\<`void`\>

#### See

[capire docs](https://cap.cloud.sap/docs/node.js/queue#task-processing)

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`flush`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-flush)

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

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`foreach`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-foreach)

***

<a id="api-get"></a>

### get()

```ts
get<T = any>(entityOrPath: target, data?: object): Promise<T>;
```

Constructs and sends a GET request.

#### Type Parameters

<a id="api-t-7"></a>

##### T

`T` = `any`

#### Parameters

##### entityOrPath

[`target`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.target.md)

##### data?

`object`

#### Returns

`Promise`\<`T`\>

#### See

[capire docs](https://cap.cloud.sap/docs/node.js/core-services#rest-style-api)

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`get`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-get)

***

<a id="api-init"></a>

### init()

```ts
init(): Promise<void>;
```

Acts like a parameter-less constructor. Ensure to call `await super.init()` to have the base class’s handlers added.
You may register own handlers before the base class’s ones, to intercept requests before the default handlers snap in.

#### Returns

`Promise`\<`void`\>

#### See

[capire docs](https://cap.cloud.sap/docs/node.js/core-services#srv-init)

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`init`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-init)

***

<a id="api-new"></a>

### new()

#### Call Signature

```ts
new<T extends Constructable<any>>(draft: T, data: { [K in string | number | symbol]?: InstanceType<T>[K] }): Promise<unknown>;
```

##### Type Parameters

<a id="api-t-8"></a>

###### T

`T` *extends* `Constructable`\<`any`\>

##### Parameters

###### draft

`T`

###### data

\{ \[K in string \| number \| symbol\]?: InstanceType\<T\>\[K\] \}

##### Returns

`Promise`\<`unknown`\>

#### Call Signature

```ts
new<T extends Constructable<any>>(draft: T): {
  for(keys: any[]): Promise<unknown>;
};
```

##### Type Parameters

<a id="api-t-9"></a>

###### T

`T` *extends* `Constructable`\<`any`\>

##### Parameters

###### draft

`T`

##### Returns

```ts
{
  for(keys: any[]): Promise<unknown>;
}
```

###### for()

```ts
for(keys: any[]): Promise<unknown>;
```

###### Parameters

###### keys

`any`[]

###### Returns

`Promise`\<`unknown`\>

***

<a id="api-on"></a>

### on()

#### Call Signature

```ts
on<T extends ArrayConstructable<any>>(
   eve: event, 
   entity: T | T[], 
   handler: On<Unwrap<T>>
): this;
```

##### Type Parameters

<a id="api-t-10"></a>

###### T

`T` *extends* `ArrayConstructable`\<`any`\>

##### Parameters

###### eve

[`event`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.event.md)

###### entity

`T` \| `T`[]

###### handler

[`On`](@cap-js.cds-types.dist.cds-types.@sap.cds.CRUDEventHandler.TypeAlias.On.md)\<`Unwrap`\<`T`\>\>

##### Returns

`this`

##### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`on`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-on)

#### Call Signature

```ts
on<T extends Constructable<any>>(
   eve: event, 
   entity: T | T[], 
   handler: On<InstanceType<T>>
): this;
```

##### Type Parameters

<a id="api-t-11"></a>

###### T

`T` *extends* `Constructable`\<`any`\>

##### Parameters

###### eve

[`event`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.event.md)

###### entity

`T` \| `T`[]

###### handler

[`On`](@cap-js.cds-types.dist.cds-types.@sap.cds.CRUDEventHandler.TypeAlias.On.md)\<`InstanceType`\<`T`\>\>

##### Returns

`this`

##### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`on`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-on)

#### Call Signature

```ts
on<F extends CdsFunction>(
   boundAction: F, 
   service: string, 
   handler: ActionEventHandler<F["__self"], F["__parameters"], void | Error | F["__returns"]>
): this;
```

##### Type Parameters

<a id="api-f-4"></a>

###### F

`F` *extends* [`CdsFunction`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.CdsFunction.md)

##### Parameters

###### boundAction

`F`

###### service

`string`

###### handler

[`ActionEventHandler`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.ActionEventHandler.md)\<`F`\[`"__self"`\], `F`\[`"__parameters"`\], `void` \| `Error` \| `F`\[`"__returns"`\]\>

##### Returns

`this`

##### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`on`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-on)

#### Call Signature

```ts
on<F extends CdsFunction>(unboundAction: F, handler: ActionEventHandler<F["__self"], F["__parameters"], void | Error | F["__returns"]>): this;
```

##### Type Parameters

<a id="api-f-5"></a>

###### F

`F` *extends* [`CdsFunction`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.CdsFunction.md)

##### Parameters

###### unboundAction

`F`

###### handler

[`ActionEventHandler`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.ActionEventHandler.md)\<`F`\[`"__self"`\], `F`\[`"__parameters"`\], `void` \| `Error` \| `F`\[`"__returns"`\]\>

##### Returns

`this`

##### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`on`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-on)

#### Call Signature

```ts
on<E extends {
new (...args: any): any;
  kind: "event";
}>(eve: E, handler: EventHandler<InstanceType<E>>): this;
```

##### Type Parameters

<a id="api-e"></a>

###### E

`E` *extends* \{
new (...`args`: `any`): `any`;
  `kind`: `"event"`;
\}

##### Parameters

###### eve

`E`

###### handler

[`EventHandler`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.EventHandler.md)\<`InstanceType`\<`E`\>\>

##### Returns

`this`

##### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`on`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-on)

#### Call Signature

```ts
on(
   eve: event, 
   entity: target, 
   handler: OnEventHandler
): this;
```

##### Parameters

###### eve

[`event`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.event.md)

###### entity

[`target`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.target.md)

###### handler

[`OnEventHandler`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.OnEventHandler.md)

##### Returns

`this`

##### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`on`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-on)

#### Call Signature

```ts
on(eve: event, handler: OnEventHandler): this;
```

##### Parameters

###### eve

[`event`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.event.md)

###### handler

[`OnEventHandler`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.OnEventHandler.md)

##### Returns

`this`

##### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`on`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-on)

#### Call Signature

```ts
on(eve: "error", handler: OnErrorHandler): this;
```

##### Parameters

###### eve

`"error"`

###### handler

[`OnErrorHandler`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.OnErrorHandler.md)

##### Returns

`this`

##### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`on`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-on)

***

<a id="api-patch"></a>

### patch()

```ts
patch<T = any>(entityOrPath: target, data?: object): Promise<T>;
```

Constructs and sends a PATCH request.

#### Type Parameters

<a id="api-t-12"></a>

##### T

`T` = `any`

#### Parameters

##### entityOrPath

[`target`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.target.md)

##### data?

`object`

#### Returns

`Promise`\<`T`\>

#### See

[capire docs](https://cap.cloud.sap/docs/node.js/core-services#rest-style-api)

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`patch`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-patch)

***

<a id="api-post"></a>

### post()

```ts
post<T = any>(entityOrPath: target, data?: object): Promise<T>;
```

Constructs and sends a POST request.

#### Type Parameters

<a id="api-t-13"></a>

##### T

`T` = `any`

#### Parameters

##### entityOrPath

[`target`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.target.md)

##### data?

`object`

#### Returns

`Promise`\<`T`\>

#### See

[capire docs](https://cap.cloud.sap/docs/node.js/core-services#rest-style-api)

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`post`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-post)

***

<a id="api-prepend"></a>

### prepend()

```ts
prepend(fn: ServiceImpl): this;
```

#### Parameters

##### fn

[`ServiceImpl`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.ServiceImpl.md)

#### Returns

`this`

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`prepend`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-prepend)

***

<a id="api-put"></a>

### put()

```ts
put<T = any>(entityOrPath: target, data?: object): Promise<T>;
```

Constructs and sends a PUT request.

#### Type Parameters

<a id="api-t-14"></a>

##### T

`T` = `any`

#### Parameters

##### entityOrPath

[`target`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.target.md)

##### data?

`object`

#### Returns

`Promise`\<`T`\>

#### See

[capire docs](https://cap.cloud.sap/docs/node.js/core-services#rest-style-api)

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`put`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-put)

***

<a id="api-reject"></a>

### reject()

```ts
reject(eves: event, ...entity: target[]): this;
```

#### Parameters

##### eves

[`event`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.event.md)

##### entity

...[`target`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.target.md)[]

#### Returns

`this`

#### Inherited from

[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md).[`reject`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md#api-reject)

***

<a id="api-save"></a>

### save()

```ts
save(draft: Constructable, keys: any[]): Promise<unknown>;
```

#### Parameters

##### draft

`Constructable`

##### keys

`any`[]

#### Returns

`Promise`\<`unknown`\>
