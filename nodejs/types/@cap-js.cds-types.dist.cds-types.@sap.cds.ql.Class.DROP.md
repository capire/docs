[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / [ql](@cap-js.cds-types.dist.cds-types.@sap.cds.Namespace.ql.md) / DROP

# Class: DROP\<T\>

## Extends

- [`ConstructedQuery`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.ConstructedQuery.md)\<`T`\>

## Type Parameters

<a id="api-t"></a>

### T

`T`

## Properties

<a id="api-drop"></a>

### DROP

```ts
DROP: {
  entity: string;
  table: ref;
  view: ref;
};
```

#### entity

```ts
entity: string;
```

#### table

```ts
table: ref;
```

#### view

```ts
view: ref;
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
static entity(entity: EntityDescription): DROP_3<EntityDescription>;
```

#### Parameters

##### entity

`EntityDescription`

#### Returns

`DROP_3`\<`EntityDescription`\>
