[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / connect

# Variable: connect

```ts
const connect: {
(options?: 
  | string
  | cds_connect_options): Promise<typeof cds_2>;
  to(datasource: string, options?: cds_connect_options): Promise<Service>;
  to(datasource: "db", options?: cds_connect_options): Promise<DatabaseService>;
  to<S>(datasource: new () => S, options?: cds_connect_options): Promise<S>;
  to<S>(datasource: S, options?: cds_connect_options): Promise<CdsFunctions<S> & Service>;
  to(options: cds_connect_options): Promise<Service>;
};
```

## Type Declaration

Connects the primary datasource.

## Parameters

### options?

  \| `string`
  \| [`cds_connect_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.cds_connect_options.md)

## Returns

`Promise`\<*typeof* `cds_2`\>

## See

[capire](https://cap.cloud.sap/docs/node.js/cds-connect)

<a id="api-to"></a>

### to()

#### Call Signature

```ts
to(datasource: string, options?: cds_connect_options): Promise<Service>;
```

Connects to a specific datasource.

##### Parameters

###### datasource

`string`

###### options?

[`cds_connect_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.cds_connect_options.md)

##### Returns

`Promise`\<[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md)\>

##### Example

```ts
await cds.connect.to ('service')
```

##### See

[capire](https://cap.cloud.sap/docs/node.js/cds-connect#cds-connect-to)

#### Call Signature

```ts
to(datasource: "db", options?: cds_connect_options): Promise<DatabaseService>;
```

Shortcut for 'db' as the primary database returning `cds.DatabaseService`

##### Parameters

###### datasource

`"db"`

###### options?

[`cds_connect_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.cds_connect_options.md)

##### Returns

`Promise`\<[`DatabaseService`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.DatabaseService.md)\>

##### Example

```ts
await cds.connect.to ('db')
```

#### Call Signature

```ts
to<S extends Service>(datasource: new () => S, options?: cds_connect_options): Promise<S>;
```

Connects to a specific datasource via a Service subclass

##### Type Parameters

<a id="api-tos"></a>

###### S

`S` *extends* [`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md)

##### Parameters

###### datasource

new () => `S`

###### options?

[`cds_connect_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.cds_connect_options.md)

##### Returns

`Promise`\<`S`\>

##### Example

```ts
await cds.connect.to (ServiceClass)
```

##### See

[capire](https://cap.cloud.sap/docs/node.js/cds-connect#cds-connect-to)

#### Call Signature

```ts
to<S>(datasource: S, options?: cds_connect_options): Promise<CdsFunctions<S> & Service>;
```

Connects to a specific datasource via a Service class from cds-typer

##### Type Parameters

<a id="api-tos-1"></a>

###### S

`S`

##### Parameters

###### datasource

`S`

###### options?

[`cds_connect_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.cds_connect_options.md)

##### Returns

`Promise`\<[`CdsFunctions`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.CdsFunctions.md)\<`S`\> & [`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md)\>

##### Example

```ts
import ServiceClass from '#cds-models/SomeService'
  await cds.connect.to (ServiceClass)
```

##### See

[capire](https://cap.cloud.sap/docs/node.js/cds-connect#cds-connect-to)

#### Call Signature

```ts
to(options: cds_connect_options): Promise<Service>;
```

Connects to a specific datasource via options.

##### Parameters

###### options

[`cds_connect_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.cds_connect_options.md)

##### Returns

`Promise`\<[`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md)\>

##### Example

```ts
cds.connect.to ({ kind:..., impl:... })
```

##### See

[capire](https://cap.cloud.sap/docs/node.js/cds-connect#cds-connect-to)
