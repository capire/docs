[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / error

# Function: error()

## Call Signature

```ts
function error(
   status: number, 
   message: string, 
   details?: {
  stack?: unknown;
}, 
   caller?: (...args: any[]) => unknown
): Error;
```

### Parameters

#### status

`number`

#### message

`string`

#### details?

##### stack?

`unknown`

#### caller?

(...`args`: `any`[]) => `unknown`

### Returns

`Error`

### See

[capire](https://cap.cloud.sap/docs/node.js/cds-facade#cds-error)

## Call Signature

```ts
function error(
   message: string, 
   details?: {
  stack?: unknown;
  status: number;
}, 
   caller?: (...args: any[]) => unknown
): Error;
```

### Parameters

#### message

`string`

#### details?

##### stack?

`unknown`

##### status

`number`

#### caller?

(...`args`: `any`[]) => `unknown`

### Returns

`Error`

### See

[capire](https://cap.cloud.sap/docs/node.js/cds-facade#cds-error)

## Call Signature

```ts
function error(details: {
  message: string;
  status: number;
}, caller?: (...args: any[]) => unknown): Error;
```

### Parameters

#### details

##### message

`string`

##### status

`number`

#### caller?

(...`args`: `any`[]) => `unknown`

### Returns

`Error`

### See

[capire](https://cap.cloud.sap/docs/node.js/cds-facade#cds-error)

## Call Signature

```ts
function error(string: TemplateStringsArray, ...args: any[]): Error;
```

### Parameters

#### string

`TemplateStringsArray`

#### args

...`any`[]

### Returns

`Error`

### See

[capire](https://cap.cloud.sap/docs/node.js/cds-facade#cds-error)
