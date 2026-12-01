[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / [ql](@cap-js.cds-types.dist.cds-types.@sap.cds.Namespace.ql.md) / UPDATE

# Class: UPDATE\<T\>

## Extends

- `Where`\<`T`\>
- `And`
- `ByKey`
- [`ConstructedQuery`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.ConstructedQuery.md)\<`T`\>

## Type Parameters

<a id="api-t"></a>

### T

`T`

## Properties

<a id="api-and"></a>

### and

```ts
and: TaggedTemplateQueryPart<UPDATE_3<T>> & ((predicate: object) => this) & ((...expr: any[]) => this);
```

#### Inherited from

`And.and`

***

<a id="api-set"></a>

### set

```ts
set: UpdateSet<UPDATE_3<T>, T>;
```

***

<a id="api-update"></a>

### UPDATE

```ts
UPDATE: {
  data: {
   [key: string]: expr;
  };
  entity: string | ref;
  where?: _xpr;
};
```

#### data

```ts
data: {
[key: string]: expr;
};
```

##### Index Signature

```ts
[key: string]: expr
```

#### entity

```ts
entity: string | ref;
```

#### where?

```ts
where?: _xpr;
```

***

<a id="api-where"></a>

### where

```ts
where: HavingWhere<UPDATE_3<T>, T>;
```

#### Inherited from

`Where.where`

***

<a id="api-with"></a>

### with

```ts
with: UpdateSet<UPDATE_3<T>, T>;
```

***

<a id="api-entity"></a>

### entity

```ts
static entity: TaggedTemplateQueryPart<UPDATE_3<any>> & (<T>(entity: T, primaryKey?: PK) => UPDATE_3<SingularInstanceType<T>>) & (<T>(entity: T, primaryKey?: PK) => UPDATE_3<InstanceType<T>>) & ((entity: Definition_2 | ref | EntityDescription, primaryKey?: PK) => UPDATE_3<any>) & (<T>(subject: NonConstructable<T>) => UPDATE_3<InstanceType<EntityClassFromInstance<T>>>) & (<T>(entity: T, primaryKey?: PK) => UPDATE_3<T>);
```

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

<a id="api-bykey"></a>

### byKey()

```ts
byKey(primaryKey?: PK): this;
```

#### Parameters

##### primaryKey?

`PK`

#### Returns

`this`

#### Inherited from

`ByKey.byKey`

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
