[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / Send

# Type Alias: Send\<AddOn = \{ \}\>

```ts
type Send<AddOn = {
}> = {
  <T>(event: event, path: string, data?: object, headers?: object): Promise<T> & AddOn;
  <T>(event: event, data?: object, headers?: object): Promise<T> & AddOn;
  <T>(details: {
  data?: object;
  event: event;
  headers?: object;
}): Promise<T> & AddOn;
  <T>(details: {
  data?: object;
  headers?: object;
  query: ConstructedQuery<T>;
}): Promise<T> & AddOn;
  <T>(details: {
  data?: object;
  headers?: object;
  method: eventName;
  path: string;
}): Promise<T> & AddOn;
  <T>(details: {
  data?: object;
  entity: linked_2.Definition | string;
  event: eventName;
  headers?: object;
  params?: object;
}): Promise<T> & AddOn;
};
```

## Type Parameters

<a id="api-addon"></a>

### AddOn

`AddOn` = \{
\}

## Call Signature

```ts
<T = any>(
   event: event, 
   path: string, 
   data?: object, 
   headers?: object
): Promise<T> & AddOn;
```

### Type Parameters

<a id="api-__typet"></a>

#### T

`T` = `any`

### Parameters

#### event

[`event`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.event.md)

#### path

`string`

#### data?

`object`

#### headers?

`object`

### Returns

`Promise`\<`T`\> & `AddOn`

## Call Signature

```ts
<T = any>(
   event: event, 
   data?: object, 
   headers?: object
): Promise<T> & AddOn;
```

### Type Parameters

<a id="api-__typet-1"></a>

#### T

`T` = `any`

### Parameters

#### event

[`event`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.event.md)

#### data?

`object`

#### headers?

`object`

### Returns

`Promise`\<`T`\> & `AddOn`

## Call Signature

```ts
<T = any>(details: {
  data?: object;
  event: event;
  headers?: object;
}): Promise<T> & AddOn;
```

### Type Parameters

<a id="api-__typet-2"></a>

#### T

`T` = `any`

### Parameters

#### details

##### data?

`object`

##### event

[`event`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.event.md)

##### headers?

`object`

### Returns

`Promise`\<`T`\> & `AddOn`

## Call Signature

```ts
<T = any>(details: {
  data?: object;
  headers?: object;
  query: ConstructedQuery<T>;
}): Promise<T> & AddOn;
```

### Type Parameters

<a id="api-__typet-3"></a>

#### T

`T` = `any`

### Parameters

#### details

##### data?

`object`

##### headers?

`object`

##### query

[`ConstructedQuery`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.ConstructedQuery.md)\<`T`\>

### Returns

`Promise`\<`T`\> & `AddOn`

## Call Signature

```ts
<T = any>(details: {
  data?: object;
  headers?: object;
  method: eventName;
  path: string;
}): Promise<T> & AddOn;
```

### Type Parameters

<a id="api-__typet-4"></a>

#### T

`T` = `any`

### Parameters

#### details

##### data?

`object`

##### headers?

`object`

##### method

[`eventName`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.eventName.md)

##### path

`string`

### Returns

`Promise`\<`T`\> & `AddOn`

## Call Signature

```ts
<T = any>(details: {
  data?: object;
  entity: linked_2.Definition | string;
  event: eventName;
  headers?: object;
  params?: object;
}): Promise<T> & AddOn;
```

### Type Parameters

<a id="api-__typet-5"></a>

#### T

`T` = `any`

### Parameters

#### details

##### data?

`object`

##### entity

`linked_2.Definition` \| `string`

##### event

[`eventName`](@cap-js.cds-types.dist.cds-types.@sap.cds.types.TypeAlias.eventName.md)

##### headers?

`object`

##### params?

`object`

### Returns

`Promise`\<`T`\> & `AddOn`
