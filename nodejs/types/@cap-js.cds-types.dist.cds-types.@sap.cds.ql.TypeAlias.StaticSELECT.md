[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / [ql](@cap-js.cds-types.dist.cds-types.@sap.cds.Namespace.ql.md) / StaticSELECT

# Type Alias: StaticSELECT\<T\>

```ts
type StaticSELECT<T> = {
  columns: SELECT<T>["columns"];
} & typeof SELECT & SELECT<T>["columns"] & SELECT_from & SELECT_one;
```

## Type Parameters

<a id="api-t"></a>

### T

`T`

## Type Declaration

### columns

```ts
columns: SELECT<T>["columns"];
```
