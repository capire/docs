[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / [ql](@cap-js.cds-types.dist.cds-types.@sap.cds.Namespace.ql.md) / PredicateMap

# Type Alias: PredicateMap\<T\>

```ts
type PredicateMap<T> = _PredicateMap<UnwrappedInstanceType<T>>;
```

**`Beta`**

helper

## Type Parameters

<a id="api-t"></a>

### T

`T`

## Example

```js
const predicate: PredicateMap<Books> = {
  title: 'foo',
  or: {
    price: { '>': 42 }
  }
}
const result = await SELECT.from(Books).where(predicate)
```
Note that you _have to_ explicitly type the predicate variable with `PredicateMap<T>`,
as we can not offer this type as overload to `.where()` or `.having()`.
