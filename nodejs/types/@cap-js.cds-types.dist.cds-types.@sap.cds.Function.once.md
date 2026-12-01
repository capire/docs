[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / once

# Function: once()

## Call Signature

```ts
function once(event: "loaded", listener: (model: CSN) => void): typeof cds_2;
```

### Parameters

#### event

`"loaded"`

#### listener

(`model`: [`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)) => `void`

### Returns

*typeof* `cds_2`

## Call Signature

```ts
function once(event: "connect", listener: (srv: Service) => void): typeof cds_2;
```

### Parameters

#### event

`"connect"`

#### listener

(`srv`: [`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md)) => `void`

### Returns

*typeof* `cds_2`

## Call Signature

```ts
function once(event: "bootstrap", listener: (app: Application) => void): typeof cds_2;
```

### Parameters

#### event

`"bootstrap"`

#### listener

(`app`: `Application`) => `void`

### Returns

*typeof* `cds_2`

## Call Signature

```ts
function once(event: "compile.for.runtime", listener: (model: CSN) => void): typeof cds_2;
```

### Parameters

#### event

`"compile.for.runtime"`

#### listener

(`model`: [`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)) => `void`

### Returns

*typeof* `cds_2`

## Call Signature

```ts
function once(event: "compile.to.dbx", listener: (model: CSN) => void): typeof cds_2;
```

### Parameters

#### event

`"compile.to.dbx"`

#### listener

(`model`: [`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)) => `void`

### Returns

*typeof* `cds_2`

## Call Signature

```ts
function once(event: "compile.to.edmx", listener: (model: CSN) => void): typeof cds_2;
```

### Parameters

#### event

`"compile.to.edmx"`

#### listener

(`model`: [`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)) => `void`

### Returns

*typeof* `cds_2`

## Call Signature

```ts
function once(event: "serving", listener: (srv: Service) => void): typeof cds_2;
```

### Parameters

#### event

`"serving"`

#### listener

(`srv`: [`Service`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Service.md)) => `void`

### Returns

*typeof* `cds_2`

## Call Signature

```ts
function once(event: "served", listener: (all: cds_services) => void): typeof cds_2;
```

### Parameters

#### event

`"served"`

#### listener

(`all`: [`cds_services`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.cds_services.md)) => `void`

### Returns

*typeof* `cds_2`

## Call Signature

```ts
function once(event: "listening", listener: (args: {
  server: Server<typeof IncomingMessage, typeof ServerResponse>;
  url: string;
}) => void): typeof cds_2;
```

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
function once(event: "shutdown", listener: () => void): typeof cds_2;
```

### Parameters

#### event

`"shutdown"`

#### listener

() => `void`

### Returns

*typeof* `cds_2`
