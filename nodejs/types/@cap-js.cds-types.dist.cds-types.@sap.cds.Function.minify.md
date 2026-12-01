[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / minify

# Function: minify()

```ts
function minify(model: CSN): CSN;
```

Minifies a given CSN model by removing all unused1 types and aspects, as well all entities tagged with `@cds.persistence.skip:'if-unused'`

## Parameters

### model

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

## Returns

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

## See

[capire](https://cap.cloud.sap/docs/node.js/cds-compile#cds-minify)
