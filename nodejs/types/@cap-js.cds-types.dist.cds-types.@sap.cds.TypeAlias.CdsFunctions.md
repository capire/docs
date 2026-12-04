[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / CdsFunctions

# Type Alias: CdsFunctions\<T\>

```ts
type CdsFunctions<T> = Pick<T, { [K in keyof T]: T[K] extends CdsFunction ? K : never }[keyof T]>;
```

**`Beta`**

helper

## Type Parameters

<a id="api-t"></a>

### T

`T`
