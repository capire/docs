[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / extend

# Function: extend()

```ts
function extend<T>(target: T): {
  with<E>(...ext: E): T & Intersect<E>;
};
```

Add aspects to a given object, for example:

## Type Parameters

<a id="api-t"></a>

### T

`T`

## Parameters

### target

`T`

## Returns

```ts
{
  with<E>(...ext: E): T & Intersect<E>;
}
```

### with()

```ts
with<E extends readonly any[]>(...ext: E): T & Intersect<E>;
```

#### Type Parameters

##### E

`E` *extends* readonly `any`[]

#### Parameters

##### ext

...`E`

#### Returns

`T` & `Intersect`\<`E`\>

## Example

```js
   extend (Object.prototype) .with (class {
      get foo() { return ... }
      bar() {...}
   }.prototype)
```
