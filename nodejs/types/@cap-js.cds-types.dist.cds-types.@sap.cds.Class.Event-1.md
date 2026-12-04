[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / Event

# Class: Event\<T = `unknown`\>

## See

[capire docs](https://cap.cloud.sap/docs/node.js/events)

## Extends

- [`EventContext`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.EventContext.md)

## Extended by

- [`Request`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Request.md)

## Type Parameters

<a id="api-t"></a>

### T

`T` = `unknown`

## Constructors

<a id="api-constructor"></a>

### Constructor

```ts
new Event<T = unknown>(properties: {
  data?: object;
  event: string;
  headers?: object;
  query?: object;
}): Event_2<T>;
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

`Event_2`\<`T`\>

#### Inherited from

[`EventContext`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.EventContext.md).[`constructor`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.EventContext.md#api-constructor)

## Properties

<a id="api-data"></a>

### data

```ts
data: T;
```

***

<a id="api-event"></a>

### event

```ts
event: string;
```

***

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

#### Inherited from

[`EventContext`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.EventContext.md).[`features`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.EventContext.md#api-features)

***

<a id="api-headers"></a>

### headers

```ts
headers: any;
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

#### Inherited from

[`EventContext`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.EventContext.md).[`http`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.EventContext.md#api-http)

***

<a id="api-id"></a>

### id

```ts
id: string;
```

#### Inherited from

[`EventContext`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.EventContext.md).[`id`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.EventContext.md#api-id)

***

<a id="api-locale"></a>

### locale?

```ts
locale?: string;
```

ISO 639-1 language code, optionally followed by an underscore and ISO 3166-1 alpha-2 country code, e.g. "en" or "en_US".
May be `undefined` if the `AcceptLanguage` header is not set in the incoming request.

#### Inherited from

[`EventContext`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.EventContext.md).[`locale`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.EventContext.md#api-locale)

***

<a id="api-model"></a>

### model

```ts
model: LinkedCSN;
```

#### Inherited from

[`EventContext`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.EventContext.md).[`model`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.EventContext.md#api-model)

***

<a id="api-tenant"></a>

### tenant

```ts
tenant: string;
```

#### Inherited from

[`EventContext`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.EventContext.md).[`tenant`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.EventContext.md#api-tenant)

***

<a id="api-timestamp"></a>

### timestamp

```ts
timestamp: Date;
```

#### Inherited from

[`EventContext`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.EventContext.md).[`timestamp`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.EventContext.md#api-timestamp)

***

<a id="api-user"></a>

### user

```ts
user: User;
```

#### Inherited from

[`EventContext`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.EventContext.md).[`user`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.EventContext.md#api-user)

## Methods

<a id="api-before"></a>

### before()

```ts
before(phase: "commit", handler: () => void): void;
```

#### Parameters

##### phase

`"commit"`

##### handler

() => `void`

#### Returns

`void`

***

<a id="api-on"></a>

### on()

```ts
on(phase: "succeeded" | "failed" | "done", handler: () => void): void;
```

#### Parameters

##### phase

`"succeeded"` \| `"failed"` \| `"done"`

##### handler

() => `void`

#### Returns

`void`
