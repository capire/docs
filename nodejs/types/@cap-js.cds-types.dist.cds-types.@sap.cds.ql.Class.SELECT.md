[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / [ql](@cap-js.cds-types.dist.cds-types.@sap.cds.Namespace.ql.md) / SELECT

# Class: SELECT\<T, Q = `SELECT_from`\>

## Extends

- `Where`\<`T`\>
- `And`
- `Having`\<`T`\>
- `GroupBy`
- `OrderBy`\<`T`\>
- `Limit`
- `Hints`
- [`ConstructedQuery`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.ConstructedQuery.md)\<`T`\>

## Type Parameters

<a id="api-t"></a>

### T

`T`

<a id="api-q"></a>

### Q

`Q` = `SELECT_from`

## Properties

<a id="api-and"></a>

### and

```ts
and: TaggedTemplateQueryPart<SELECT_3<T, Q>> & ((predicate: object) => this) & ((...expr: any[]) => this);
```

#### Inherited from

`And.and`

***

<a id="api-columns"></a>

### columns

```ts
columns: ((...col: KeyOfSingular<T>[]) => SELECT_3<T, Q>) & ((col: KeyOfSingular<T>[]) => SELECT_3<T, Q>) & ((...col: (
  | string
  | column_expr)[]) => SELECT_3<T, Q>) & ((col: (
  | string
  | column_expr)[]) => SELECT_3<T, Q>) & TaggedTemplateQueryPart<SELECT_3<T, Q>> & ((projection: Projection<T>) => this);
```

***

<a id="api-elements"></a>

### elements

```ts
elements: EntityElements;
```

***

<a id="api-foreach"></a>

### foreach

```ts
foreach: (cb: (element: Unwrap<T>) => void) => Promise<void>;
```

Calls the given callback function for each row in the result set.

#### Parameters

##### cb

(`element`: `Unwrap`\<`T`\>) => `void`

the callback function to call for each row

#### Returns

`Promise`\<`void`\>

#### See

[capire docs](https://cap.cloud.sap/docs/node.js/cds-ql#foreach)

#### Since

9.3.0

***

<a id="api-from"></a>

### from

```ts
from: Q & TaggedTemplateQueryPart<SELECT_3<T, Q>> & ((entity: EntityDescription, primaryKey?: PK, projection?: Projection<unknown>) => this);
```

***

<a id="api-groupby"></a>

### groupBy

```ts
groupBy: TaggedTemplateQueryPart<SELECT_3<T, Q>> & ((columns: Partial<{ [column in KeyOfTarget<this extends ConstructedQuery<infer E> ? E : never, never>]: any }>) => this) & ((...expr: string[]) => this) & ((ref: ref) => this);
```

#### Inherited from

`GroupBy.groupBy`

***

<a id="api-having"></a>

### having

```ts
having: HavingWhere<SELECT_3<T, Q>, T>;
```

#### Inherited from

`Having.having`

***

<a id="api-hints"></a>

### hints

```ts
hints: ((...hints: string[]) => this) & ((hints: string[]) => this);
```

#### Inherited from

`Hints.hints`

***

<a id="api-limit"></a>

### limit

```ts
limit: TaggedTemplateQueryPart<SELECT_3<T, Q>> & ((rows: number, offset?: number) => this);
```

#### Inherited from

`Limit.limit`

***

<a id="api-orderby"></a>

### orderBy

```ts
orderBy: TaggedTemplateQueryPart<SELECT_3<T, Q>> & ((...col: KeyOfSingular<T>[]) => this) & ((...expr: string[]) => this);
```

#### Inherited from

`OrderBy.orderBy`

***

<a id="api-select"></a>

### SELECT

```ts
SELECT: {
  columns?: column_expr[];
  count?: boolean;
  distinct?: true;
  excluding?: string[];
  forShareLock?: {
     wait: number;
  };
  forUpdate?: {
     wait: number;
  };
  from: source;
  groupBy?: expr[];
  having?: _xpr;
  limit?: {
     offset: val;
     rows: val;
  };
  mixin?: {
   [key: string]: expr;
  };
  one?: boolean;
  orderBy?: ordering_term[];
  search?: _xpr;
  where?: _xpr;
} & {
  count?: boolean;
  forShareLock?: {
     wait: number;
  };
  forUpdate?: {
     wait: number;
  };
  search?: _xpr;
};
```

#### Type Declaration

##### columns?

```ts
columns?: column_expr[];
```

##### count?

```ts
count?: boolean;
```

##### distinct?

```ts
distinct?: true;
```

##### excluding?

```ts
excluding?: string[];
```

##### forShareLock?

```ts
forShareLock?: {
  wait: number;
};
```

###### forShareLock.wait

```ts
wait: number;
```

##### forUpdate?

```ts
forUpdate?: {
  wait: number;
};
```

###### forUpdate.wait

```ts
wait: number;
```

##### from

```ts
from: source;
```

##### groupBy?

```ts
groupBy?: expr[];
```

##### having?

```ts
having?: _xpr;
```

##### limit?

```ts
limit?: {
  offset: val;
  rows: val;
};
```

###### limit.offset

```ts
offset: val;
```

###### limit.rows

```ts
rows: val;
```

##### mixin?

```ts
mixin?: {
[key: string]: expr;
};
```

###### Index Signature

```ts
[key: string]: expr
```

##### one?

```ts
one?: boolean;
```

##### orderBy?

```ts
orderBy?: ordering_term[];
```

##### search?

```ts
search?: _xpr;
```

##### where?

```ts
where?: _xpr;
```

##### count?

```ts
count?: boolean;
```

##### forShareLock?

```ts
forShareLock?: {
  wait: number;
};
```

###### forShareLock.wait

```ts
wait: number;
```

##### forUpdate?

```ts
forUpdate?: {
  wait: number;
};
```

###### forUpdate.wait

```ts
wait: number;
```

##### search?

```ts
search?: _xpr;
```

***

<a id="api-where"></a>

### where

```ts
where: HavingWhere<SELECT_3<T, Q>, T>;
```

#### Inherited from

`Where.where`

***

<a id="api-distinct"></a>

### distinct

```ts
static distinct: typeof SELECT_3;
```

***

<a id="api-from-1"></a>

### from

```ts
static from: TaggedTemplateQueryPart<Awaitable<SELECT_3<any, SELECT_from>, any>> & (<E>(entityType: E, projection?: Projection<QLExtensions<SingularInstanceType<E>>>) => Awaitable<SELECT_3<E, SELECT_from>, InstanceType<E>>) & (<E>(entityType: E, primaryKey: PK, projection?: Projection<SingularInstanceType<E>>) => Awaitable<SELECT_3<SingularInstanceType<E>, SELECT_from>, SingularInstanceType<E> | null>) & (<T>(entity: EntityDescription, primaryKey?: PK, projection?: Projection<T>) => SELECT_3<T>) & (<T>(entity: T[], projection?: Projection<T>) => SELECT_3<T, SELECT_from> & Promise<T[]>) & (<T>(entity: T[], primaryKey: PK, projection?: Projection<T>) => Awaitable<SELECT_3<T, SELECT_from>, T>) & ((subject: ref) => SELECT_3<any>) & (<T>(subject: NonConstructable<T>) => Awaitable<SELECT_3<InstanceType<EntityClassFromInstance<T>>, SELECT_from>, InstanceType<EntityClassFromInstance<T>>[]>) & (<T>(entityType: T, columns: string[]) => Awaitable<SELECT_3<PluralInstanceType<T>, SELECT_from>, PluralInstanceType<T>>) & (<T>(entityType: T, primaryKey: PK, columns: string[]) => Awaitable<SELECT_3<InstanceType<T>, SELECT_from>, InstanceType<T>>) & (<T>(entityType: T, projection?: Projection<InstanceType<T>>) => Awaitable<SELECT_3<PluralInstanceType<T>, SELECT_from>, PluralInstanceType<T>>) & (<T>(entityType: T, primaryKey: PK, projection?: Projection<InstanceType<T>>) => Awaitable<SELECT_3<InstanceType<T>, SELECT_from>, InstanceType<T>>) & {
  localized: SELECT_from;
};
```

#### Type Declaration

##### localized

```ts
localized: SELECT_from;
```

***

<a id="api-localized"></a>

### localized

```ts
static localized: TaggedTemplateQueryPart<Awaitable<SELECT_3<any, SELECT_from>, any>> & (<E>(entityType: E, projection?: Projection<QLExtensions<SingularInstanceType<E>>>) => Awaitable<SELECT_3<E, SELECT_from>, InstanceType<E>>) & (<E>(entityType: E, primaryKey: PK, projection?: Projection<SingularInstanceType<E>>) => Awaitable<SELECT_3<SingularInstanceType<E>, SELECT_from>, SingularInstanceType<E> | null>) & (<T>(entity: EntityDescription, primaryKey?: PK, projection?: Projection<T>) => SELECT_3<T>) & (<T>(entity: T[], projection?: Projection<T>) => SELECT_3<T, SELECT_from> & Promise<T[]>) & (<T>(entity: T[], primaryKey: PK, projection?: Projection<T>) => Awaitable<SELECT_3<T, SELECT_from>, T>) & ((subject: ref) => SELECT_3<any>) & (<T>(subject: NonConstructable<T>) => Awaitable<SELECT_3<InstanceType<EntityClassFromInstance<T>>, SELECT_from>, InstanceType<EntityClassFromInstance<T>>[]>) & (<T>(entityType: T, columns: string[]) => Awaitable<SELECT_3<PluralInstanceType<T>, SELECT_from>, PluralInstanceType<T>>) & (<T>(entityType: T, primaryKey: PK, columns: string[]) => Awaitable<SELECT_3<InstanceType<T>, SELECT_from>, InstanceType<T>>) & (<T>(entityType: T, projection?: Projection<InstanceType<T>>) => Awaitable<SELECT_3<PluralInstanceType<T>, SELECT_from>, PluralInstanceType<T>>) & (<T>(entityType: T, primaryKey: PK, projection?: Projection<InstanceType<T>>) => Awaitable<SELECT_3<InstanceType<T>, SELECT_from>, InstanceType<T>>) & {
  from: SELECT_from;
};
```

#### Type Declaration

##### from

```ts
from: SELECT_from;
```

***

<a id="api-one"></a>

### one

```ts
static one: TaggedTemplateQueryPart<Awaitable<SELECT_3<any, SELECT_one>, any>> & (<T>(entityType: T, projection?: Projection<QLExtensions<SingularInstanceType<T>>>) => Awaitable<SELECT_3<SingularInstanceType<T>, SELECT_one>, SingularInstanceType<T> | null | undefined>) & (<T>(entityType: T, primaryKey: PK, projection?: Projection<QLExtensions<SingularInstanceType<T>>>) => Awaitable<SELECT_3<SingularInstanceType<T>, SELECT_one>, SingularInstanceType<T> | null | undefined>) & ((entity: EntityDescription, primaryKey?: PK, projection?: Projection<unknown>) => SELECT_3<any, SELECT_one>) & (<T>(entity: T[], projection?: Projection<T>) => Awaitable<SELECT_3<T, SELECT_one>, T | null | undefined>) & (<T>(entity: T[], primaryKey: PK, projection?: Projection<T>) => Awaitable<SELECT_3<T, SELECT_one>, T | null | undefined>) & (<T>(entity: new () => T, projection?: Projection<T>) => Awaitable<SELECT_3<T, SELECT_one>, T | null | undefined>) & (<T>(entity: new () => T, primaryKey: PK, projection?: Projection<T>) => Awaitable<SELECT_3<T, SELECT_one>, T | null | undefined>) & ((subject: ref) => SELECT_3<any>) & (<T>(subject: NonConstructable<T>) => Awaitable<SELECT_3<InstanceType<EntityClassFromInstance<T>>, SELECT_one>, InstanceType<EntityClassFromInstance<T>> | null | undefined>) & {
  from: SELECT_one;
} & {
  localized: SELECT_one;
};
```

#### Type Declaration

##### from

```ts
from: SELECT_one;
```

##### localized

```ts
localized: SELECT_one;
```

## Methods

<a id="api-asynciterator"></a>

### \[asyncIterator\]()

```ts
[asyncIterator](): AsyncIterableIterator<Unwrap<T>>;
```

#### Returns

`AsyncIterableIterator`\<`Unwrap`\<`T`\>\>

***

<a id="api-alias"></a>

### alias()

```ts
alias(as: string): this;
```

#### Parameters

##### as

`string`

#### Returns

`this`

***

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

<a id="api-forsharelock"></a>

### forShareLock()

```ts
forShareLock(): this;
```

#### Returns

`this`

***

<a id="api-forupdate"></a>

### forUpdate()

```ts
forUpdate(__namedParameters?: {
  wait?: number;
}): this;
```

#### Parameters

##### \_\_namedParameters?

###### wait?

`number`

#### Returns

`this`

***

<a id="api-pipeline"></a>

### pipeline()

#### Call Signature

```ts
pipeline(stream: Writable): Promise<void>;
```

Pipes the raw data stream into the given writable stream.

##### Parameters

###### stream

`Writable`

the writable stream to pipe the raw data into

##### Returns

`Promise`\<`void`\>

##### See

[capire docs](https://cap.cloud.sap/docs/node.js/cds-ql#pipeline)

##### Since

9.3.0

#### Call Signature

```ts
pipeline(): Promise<Readable>;
```

##### Returns

`Promise`\<`Readable`\>

##### Deprecated

use `.stream()` instead

***

<a id="api-stream"></a>

### stream()

```ts
stream(): Promise<Readable>;
```

Returns the raw data stream.

#### Returns

`Promise`\<`Readable`\>

Readable

#### See

[capire docs](https://cap.cloud.sap/docs/node.js/cds-ql#stream)

#### Since

9.4.0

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
