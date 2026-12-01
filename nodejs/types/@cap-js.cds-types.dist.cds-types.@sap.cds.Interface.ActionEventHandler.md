[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / ActionEventHandler

# Interface: ActionEventHandler()\<S, P, R\>

## Type Parameters

<a id="api-s"></a>

### S

`S`

<a id="api-p"></a>

### P

`P`

<a id="api-r"></a>

### R

`R`

```ts
ActionEventHandler(req: ActionRequest<P, S>, next: Function): R | Promise<R>;
```

## Parameters

### req

[`ActionRequest`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.ActionRequest.md)\<`P`, `S`\>

### next

`Function`

## Returns

`R` \| `Promise`\<`R`\>
