[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / ConstructedQuery

# Class: ConstructedQuery\<T\>

## Extended by

- [`SELECT`](@cap-js.cds-types.dist.cds-types.@sap.cds.ql.Class.SELECT.md)
- [`INSERT`](@cap-js.cds-types.dist.cds-types.@sap.cds.ql.Class.INSERT.md)
- [`UPSERT`](@cap-js.cds-types.dist.cds-types.@sap.cds.ql.Class.UPSERT.md)
- [`DELETE`](@cap-js.cds-types.dist.cds-types.@sap.cds.ql.Class.DELETE.md)
- [`UPDATE`](@cap-js.cds-types.dist.cds-types.@sap.cds.ql.Class.UPDATE.md)
- [`CREATE`](@cap-js.cds-types.dist.cds-types.@sap.cds.ql.Class.CREATE.md)
- [`DROP`](@cap-js.cds-types.dist.cds-types.@sap.cds.ql.Class.DROP.md)

## Type Parameters

<a id="api-t"></a>

### T

`T`

## Constructors

<a id="api-constructor"></a>

### Constructor

```ts
new ConstructedQuery<T>(): ConstructedQuery<T>;
```

#### Returns

`ConstructedQuery`\<`T`\>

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
