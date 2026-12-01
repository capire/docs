[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / tx

# Function: tx()

Starts or joins a transaction

## See

[docs](https://cap.cloud.sap/docs/node.js/cds-tx)

## Call Signature

```ts
function tx<T>(fn: (tx: Transaction) => T): Promise<T>;
```

### Type Parameters

<a id="api-t"></a>

#### T

`T`

### Parameters

#### fn

(`tx`: [`Transaction`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.Transaction.md)) => `T`

### Returns

`Promise`\<`T`\>

## Call Signature

```ts
function tx(context?: object): Transaction;
```

### Parameters

#### context?

`object`

### Returns

[`Transaction`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.Transaction.md)

## Call Signature

```ts
function tx<T>(context: object, fn: (tx: Transaction) => T): Promise<T>;
```

### Type Parameters

<a id="api-t-1"></a>

#### T

`T`

### Parameters

#### context

`object`

#### fn

(`tx`: [`Transaction`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.Transaction.md)) => `T`

### Returns

`Promise`\<`T`\>
