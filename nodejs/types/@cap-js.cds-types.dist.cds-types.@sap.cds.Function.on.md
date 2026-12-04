[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / on

# Function: on()

## Call Signature

```ts
function on(event: "loaded", listener: (model: CSN) => void): typeof cds_2;
```

Emitted whenever a model is loaded using cds.load().

### Parameters

#### event

`"loaded"`

#### listener

(`model`: [`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)) => `void`

### Returns

*typeof* `cds_2`

## Call Signature

```ts
function on(event: "connect", listener: (srv: Service) => void): typeof cds_2;
```

Emitted whenever a specific service is connected for the first time.

### Parameters

#### event

`"connect"`

#### listener

(`srv`: [`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md)) => `void`

### Returns

*typeof* `cds_2`

## Call Signature

```ts
function on(event: "bootstrap", listener: (app: Application) => void): typeof cds_2;
```

Emitted at the very beginning of the bootstrapping process, when the
express application has been constructed but no middlewares or routes
added yet.

### Parameters

#### event

`"bootstrap"`

#### listener

(`app`: `Application`) => `void`

### Returns

*typeof* `cds_2`

## Call Signature

```ts
function on(event: "compile.for.runtime", listener: (model: CSN) => void): typeof cds_2;
```

**`Beta`**

Emitted  the model is compiled for usage in Node.js or Java runtime.

### Parameters

#### event

`"compile.for.runtime"`

#### listener

(`model`: [`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)) => `void`

### Returns

*typeof* `cds_2`

## Call Signature

```ts
function on(event: "compile.to.dbx", listener: (model: CSN) => void): typeof cds_2;
```

**`Beta`**

Emitted before database-specific artifacts, i.e. SQL DDL scripts, are generated from the model.

### Parameters

#### event

`"compile.to.dbx"`

#### listener

(`model`: [`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)) => `void`

### Returns

*typeof* `cds_2`

## Call Signature

```ts
function on(event: "compile.to.edmx", listener: (model: CSN) => void): typeof cds_2;
```

**`Beta`**

Emitted immediately before the model is compiled to edmx.

### Parameters

#### event

`"compile.to.edmx"`

#### listener

(`model`: [`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)) => `void`

### Returns

*typeof* `cds_2`

## Call Signature

```ts
function on(event: "serving", listener: (srv: Service) => void): typeof cds_2;
```

Emitted for each service served by cds.serve().

### Parameters

#### event

`"serving"`

#### listener

(`srv`: [`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md)) => `void`

### Returns

*typeof* `cds_2`

## Call Signature

```ts
function on(event: "served", listener: (all: cds_services) => void): typeof cds_2;
```

Emitted by the default, built-in `server.js` when all services are
constructed and mounted by cds.serve().

### Parameters

#### event

`"served"`

#### listener

(`all`: [`cds_services`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.cds_services.md)) => `void`

### Returns

*typeof* `cds_2`

## Call Signature

```ts
function on(event: "listening", listener: (args: {
  server: Server<typeof IncomingMessage, typeof ServerResponse>;
  url: string;
}) => void): typeof cds_2;
```

Emitted by the default, built-in `server.js` when the http server
is started and listening for incoming requests.

### Parameters

#### event

`"listening"`

#### listener

(`args`: \{
  `server`: `Server`\<*typeof* `IncomingMessage`, *typeof* `ServerResponse`\>;
  `url`: `string`;
\}) => `void`

### Returns

*typeof* `cds_2`

## Call Signature

```ts
function on(event: "shutdown", listener: () => void): typeof cds_2;
```

Emitted by the default, built-in `server.js` when the http server
is shutdown.

### Parameters

#### event

`"shutdown"`

#### listener

() => `void`

### Returns

*typeof* `cds_2`
