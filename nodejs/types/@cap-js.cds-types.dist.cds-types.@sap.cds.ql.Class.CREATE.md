[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / [ql](@cap-js.cds-types.dist.cds-types.@sap.cds.Namespace.ql.md) / CREATE

# Class: CREATE\<T\>

## Extends

- [`ConstructedQuery`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.ConstructedQuery.md)\<`T`\>

## Type Parameters

<a id="api-t"></a>

### T

`T`

## Properties

<a id="api-create"></a>

### CREATE

```ts
CREATE: {
  as: SELECT;
  entity:   | string
     | entity;
};
```

#### as

```ts
as: SELECT;
```

#### entity

```ts
entity: 
  | string
  | entity;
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

<a id="api-entity"></a>

### entity()

```ts
static entity(entity: EntityDescription): CREATE_3<EntityDescription>;
```

#### Parameters

##### entity

`EntityDescription`

#### Returns

`CREATE_3`\<`EntityDescription`\>
