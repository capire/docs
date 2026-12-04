[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / [CRUDEventHandler](@cap-js.cds-types.dist.cds-types.@sap.cds.Namespace.CRUDEventHandler.md) / After

# Type Alias: After\<P, R = `P` \| `void` \| `Error`\>

```ts
type After<P, R = P | void | Error> = (data: undefined | P, req: Request<P>) => Promise<R> | R;
```

## Type Parameters

<a id="api-p"></a>

### P

`P`

<a id="api-r"></a>

### R

`R` = `P` \| `void` \| `Error`

## Parameters

### data

`undefined` \| `P`

### req

[`Request`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Request.md)\<`P`\>

## Returns

`Promise`\<`R`\> \| `R`
