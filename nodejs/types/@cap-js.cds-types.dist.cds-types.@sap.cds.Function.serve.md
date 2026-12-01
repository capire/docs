[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / serve

# Function: serve()

```ts
function serve(service: string, options?: {
[key: string]: any;
  from?: "*" | "all" | string;
  service?: string;
}): Promise<cds_services> & cds_serve_fluent;
```

Constructs service providers from respective service definitions

## Parameters

### service

`string`

### options?

#### from?

`"*"` \| `"all"` \| `string`

#### service?

`string`

## Returns

`Promise`\<[`cds_services`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.cds_services.md)\> & [`cds_serve_fluent`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.cds_serve_fluent.md)

## See

[capire](https://cap.cloud.sap/docs/node.js/cds-serve)
