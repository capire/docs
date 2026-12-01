[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / EventContext

# Class: EventContext

Represents the invocation context of incoming request and event messages.

## See

[capire docs](https://cap.cloud.sap/docs/node.js/events)

## Extended by

- [`Event`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Event-1.md)

## Constructors

<a id="api-constructor"></a>

### Constructor

```ts
new EventContext(properties: {
  data?: object;
  event: string;
  headers?: object;
  query?: object;
}): EventContext;
```

#### Parameters

##### properties

###### data?

`object`

###### event

`string`

###### headers?

`object`

###### query?

`object`

#### Returns

`EventContext`

## Properties

<a id="api-features"></a>

### features?

```ts
features?: {
[key: string]: boolean;
};
```

#### Index Signature

```ts
[key: string]: boolean
```

***

<a id="api-http"></a>

### http?

```ts
http?: {
  req: Request<ParamsDictionary, any, any, ParsedQs, Record<string, any>>;
  res: Response<any, Record<string, any>>;
};
```

#### req

```ts
req: Request<ParamsDictionary, any, any, ParsedQs, Record<string, any>>;
```

#### res

```ts
res: Response<any, Record<string, any>>;
```

***

<a id="api-id"></a>

### id

```ts
id: string;
```

***

<a id="api-locale"></a>

### locale?

```ts
locale?: string;
```

ISO 639-1 language code, optionally followed by an underscore and ISO 3166-1 alpha-2 country code, e.g. "en" or "en_US".
May be `undefined` if the `AcceptLanguage` header is not set in the incoming request.

***

<a id="api-model"></a>

### model

```ts
model: LinkedCSN;
```

***

<a id="api-tenant"></a>

### tenant

```ts
tenant: string;
```

***

<a id="api-timestamp"></a>

### timestamp

```ts
timestamp: Date;
```

***

<a id="api-user"></a>

### user

```ts
user: User;
```
