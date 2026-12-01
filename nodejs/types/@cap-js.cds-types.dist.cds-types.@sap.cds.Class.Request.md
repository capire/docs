[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / Request

# Class: Request\<D = `any`, P *extends* `Record`\<`string`, `any`\>[] = `Record`\<`string`, `any`\>[]\>

## See

[capire docs](https://cap.cloud.sap/docs/node.js/events)

## Extends

- [`Event`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Event-1.md)\<`D`\>

## Type Parameters

<a id="api-d"></a>

### D

`D` = `any`

<a id="api-p"></a>

### P

`P` *extends* `Record`\<`string`, `any`\>[] = `Record`\<`string`, `any`\>[]

## Constructors

<a id="api-constructor"></a>

### Constructor

```ts
new Request<D = any, P extends Record<string, any>[] = Record<string, any>[]>(properties: {
  data?: object;
  event: string;
  headers?: object;
  query?: object;
}): Request_2<D, P>;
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

`Request_2`\<`D`, `P`\>

#### Inherited from

[`Event`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Event-1.md).[`constructor`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Event-1.md#api-constructor)

## Properties

<a id="api-data"></a>

### data

```ts
data: D;
```

#### Inherited from

[`Event`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Event-1.md).[`data`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Event-1.md#api-data)

***

<a id="api-entity"></a>

### entity

```ts
entity: string;
```

Shortcut to [target (entity) name](#api-target)

#### See

https://cap.cloud.sap/docs/node.js/events#req-entity

***

<a id="api-errors"></a>

### errors

```ts
errors: {
  args?: unknown[];
  code?: number;
  message: string;
  stack: string;
  target?: string;
}[];
```

#### args?

```ts
args?: unknown[];
```

#### code?

```ts
code?: number;
```

#### message

```ts
message: string;
```

#### stack

```ts
stack: string;
```

#### target?

```ts
target?: string;
```

***

<a id="api-event"></a>

### event

```ts
event: string;
```

#### Inherited from

[`Event`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Event-1.md).[`event`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Event-1.md#api-event)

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

[`Event`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Event-1.md).[`features`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Event-1.md#api-features)

***

<a id="api-headers"></a>

### headers

```ts
headers: any;
```

#### Inherited from

[`Event`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Event-1.md).[`headers`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Event-1.md#api-headers)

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

[`Event`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Event-1.md).[`http`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Event-1.md#api-http)

***

<a id="api-id"></a>

### id

```ts
id: string;
```

#### Inherited from

[`Event`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Event-1.md).[`id`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Event-1.md#api-id)

***

<a id="api-locale"></a>

### locale?

```ts
locale?: string;
```

ISO 639-1 language code, optionally followed by an underscore and ISO 3166-1 alpha-2 country code, e.g. "en" or "en_US".
May be `undefined` if the `AcceptLanguage` header is not set in the incoming request.

#### Inherited from

[`Event`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Event-1.md).[`locale`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Event-1.md#api-locale)

***

<a id="api-messages"></a>

### messages

```ts
messages: {
  message: string;
  numericSeverity: levels;
}[];
```

#### message

```ts
message: string;
```

#### numericSeverity

```ts
numericSeverity: levels;
```

***

<a id="api-method"></a>

### method

```ts
method: string;
```

***

<a id="api-model"></a>

### model

```ts
model: LinkedCSN;
```

#### Inherited from

[`Event`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Event-1.md).[`model`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Event-1.md#api-model)

***

<a id="api-params"></a>

### params

```ts
params: P;
```

***

<a id="api-path"></a>

### path

```ts
path: string;
```

***

<a id="api-query"></a>

### query

```ts
query: Query_2;
```

***

<a id="api-req"></a>

### req

```ts
req: Request<ParamsDictionary, any, any, ParsedQs, Record<string, any>>;
```

***

<a id="api-res"></a>

### res

```ts
res: Response<any, Record<string, any>>;
```

***

<a id="api-results"></a>

### results

```ts
results: D[];
```

***

<a id="api-subject"></a>

### subject

```ts
subject: ref;
```

***

<a id="api-target"></a>

### target

```ts
target: Definition_2;
```

***

<a id="api-tenant"></a>

### tenant

```ts
tenant: string;
```

#### Inherited from

[`Event`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Event-1.md).[`tenant`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Event-1.md#api-tenant)

***

<a id="api-timestamp"></a>

### timestamp

```ts
timestamp: Date;
```

#### Inherited from

[`Event`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Event-1.md).[`timestamp`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Event-1.md#api-timestamp)

***

<a id="api-user"></a>

### user

```ts
user: User;
```

#### Inherited from

[`Event`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Event-1.md).[`user`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Event-1.md#api-user)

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

#### Inherited from

[`Event`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Event-1.md).[`before`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Event-1.md#api-before)

***

<a id="api-error"></a>

### error()

#### Call Signature

```ts
error(
   message: string, 
   target?: string, 
   args?: any[]
): Error;
```

##### Parameters

###### message

`string`

###### target?

`string`

###### args?

`any`[]

##### Returns

`Error`

#### Call Signature

```ts
error(
   status: number, 
   message?: string, 
   target?: string, 
   args?: any[]
): Error;
```

##### Parameters

###### status

`number`

###### message?

`string`

###### target?

`string`

###### args?

`any`[]

##### Returns

`Error`

#### Call Signature

```ts
error(
   status: number, 
   target?: string, 
   args?: any[]
): Error;
```

##### Parameters

###### status

`number`

###### target?

`string`

###### args?

`any`[]

##### Returns

`Error`

#### Call Signature

```ts
error(message: {
  args?: any[];
  code?: string | number;
  message: string;
  status?: number;
  target?: string;
}): Error;
```

##### Parameters

###### message

###### args?

`any`[]

###### code?

`string` \| `number`

###### message

`string`

###### status?

`number`

###### target?

`string`

##### Returns

`Error`

#### Call Signature

```ts
error(message: {
  args?: any[];
  code: string | number;
  message?: string;
  status?: number;
  target?: string;
}): Error;
```

##### Parameters

###### message

###### args?

`any`[]

###### code

`string` \| `number`

###### message?

`string`

###### status?

`number`

###### target?

`string`

##### Returns

`Error`

***

<a id="api-info"></a>

### info()

#### Call Signature

```ts
info(
   message: string, 
   target?: string, 
   args?: any[]
): Error;
```

##### Parameters

###### message

`string`

###### target?

`string`

###### args?

`any`[]

##### Returns

`Error`

#### Call Signature

```ts
info(
   status: number, 
   message?: string, 
   target?: string, 
   args?: any[]
): Error;
```

##### Parameters

###### status

`number`

###### message?

`string`

###### target?

`string`

###### args?

`any`[]

##### Returns

`Error`

#### Call Signature

```ts
info(message: {
  args?: any[];
  code?: string | number;
  message: string;
  status?: number;
  target?: string;
}): Error;
```

##### Parameters

###### message

###### args?

`any`[]

###### code?

`string` \| `number`

###### message

`string`

###### status?

`number`

###### target?

`string`

##### Returns

`Error`

#### Call Signature

```ts
info(message: {
  args?: any[];
  code: string | number;
  message?: string;
  status?: number;
  target?: string;
}): Error;
```

##### Parameters

###### message

###### args?

`any`[]

###### code

`string` \| `number`

###### message?

`string`

###### status?

`number`

###### target?

`string`

##### Returns

`Error`

***

<a id="api-notify"></a>

### notify()

#### Call Signature

```ts
notify(
   message: string, 
   target?: string, 
   args?: any[]
): Error;
```

##### Parameters

###### message

`string`

###### target?

`string`

###### args?

`any`[]

##### Returns

`Error`

#### Call Signature

```ts
notify(
   status: number, 
   message?: string, 
   target?: string, 
   args?: any[]
): Error;
```

##### Parameters

###### status

`number`

###### message?

`string`

###### target?

`string`

###### args?

`any`[]

##### Returns

`Error`

#### Call Signature

```ts
notify(message: {
  args?: any[];
  code?: string | number;
  message: string;
  status?: number;
  target?: string;
}): Error;
```

##### Parameters

###### message

###### args?

`any`[]

###### code?

`string` \| `number`

###### message

`string`

###### status?

`number`

###### target?

`string`

##### Returns

`Error`

#### Call Signature

```ts
notify(message: {
  args?: any[];
  code: string | number;
  message?: string;
  status?: number;
  target?: string;
}): Error;
```

##### Parameters

###### message

###### args?

`any`[]

###### code

`string` \| `number`

###### message?

`string`

###### status?

`number`

###### target?

`string`

##### Returns

`Error`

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

#### Inherited from

[`Event`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Event-1.md).[`on`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Event-1.md#api-on)

***

<a id="api-reject"></a>

### reject()

#### Call Signature

```ts
reject(
   message: string, 
   target?: string, 
   args?: any[]
): never;
```

##### Parameters

###### message

`string`

###### target?

`string`

###### args?

`any`[]

##### Returns

`never`

#### Call Signature

```ts
reject(
   status: number, 
   message?: string, 
   target?: string, 
   args?: any[]
): never;
```

##### Parameters

###### status

`number`

###### message?

`string`

###### target?

`string`

###### args?

`any`[]

##### Returns

`never`

#### Call Signature

```ts
reject(message: {
  args?: any[];
  code?: string | number;
  message: string;
  status?: number;
  target?: string;
}): never;
```

##### Parameters

###### message

###### args?

`any`[]

###### code?

`string` \| `number`

###### message

`string`

###### status?

`number`

###### target?

`string`

##### Returns

`never`

#### Call Signature

```ts
reject(message: {
  args?: any[];
  code: string | number;
  message?: string;
  status?: number;
  target?: string;
}): never;
```

##### Parameters

###### message

###### args?

`any`[]

###### code

`string` \| `number`

###### message?

`string`

###### status?

`number`

###### target?

`string`

##### Returns

`never`

***

<a id="api-reply"></a>

### reply()

#### Call Signature

```ts
reply(results: any): void;
```

##### Parameters

###### results

`any`

##### Returns

`void`

#### Call Signature

```ts
reply(results: any, options: {
[key: string]: any;
  filename?: string;
  mimetype?: string;
}): void;
```

**`Beta`**

##### Parameters

###### results

`any`

###### options

###### filename?

`string`

###### mimetype?

`string`

##### Returns

`void`

***

<a id="api-warn"></a>

### warn()

#### Call Signature

```ts
warn(
   message: string, 
   target?: string, 
   args?: any[]
): Error;
```

##### Parameters

###### message

`string`

###### target?

`string`

###### args?

`any`[]

##### Returns

`Error`

#### Call Signature

```ts
warn(
   status: number, 
   message?: string, 
   target?: string, 
   args?: any[]
): Error;
```

##### Parameters

###### status

`number`

###### message?

`string`

###### target?

`string`

###### args?

`any`[]

##### Returns

`Error`

#### Call Signature

```ts
warn(message: {
  args?: any[];
  code?: string | number;
  message: string;
  status?: number;
  target?: string;
}): Error;
```

##### Parameters

###### message

###### args?

`any`[]

###### code?

`string` \| `number`

###### message

`string`

###### status?

`number`

###### target?

`string`

##### Returns

`Error`

#### Call Signature

```ts
warn(message: {
  args?: any[];
  code: string | number;
  message?: string;
  status?: number;
  target?: string;
}): Error;
```

##### Parameters

###### message

###### args?

`any`[]

###### code

`string` \| `number`

###### message?

`string`

###### status?

`number`

###### target?

`string`

##### Returns

`Error`
