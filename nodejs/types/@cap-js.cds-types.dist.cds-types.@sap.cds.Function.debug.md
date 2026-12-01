[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / debug

# Function: debug()

```ts
function debug(name: string): Log | undefined;
```

Shortcut to `cds.log(...).debug`, returning `undefined` if `cds.log(...)._debug` is `false`.
Use like this:

## Parameters

### name

`string`

logger name

## Returns

`Log` \| `undefined`

## Example

```js
  const dbg = cds.debug('foo')
  ...
  dbg && dbg('message')
```
