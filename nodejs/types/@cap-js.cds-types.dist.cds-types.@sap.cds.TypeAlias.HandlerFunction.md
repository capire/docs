[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / HandlerFunction

# Type Alias: HandlerFunction\<F *extends* [`CdsFunction`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.CdsFunction.md)\>

```ts
type HandlerFunction<F extends CdsFunction> = {
  parameters: {
     req: Request<F["__parameters"]>;
  };
  returns: F["__returns"];
};
```

Types herein can be used to type handler functions that are not declared in line:

## Example

```ts
import { myAction } from '#cds-models/myService'

function onMyFunction (req: HandlerFunction<typeof myAction>['parameters']['req']): HandlerFunction<typeof myAction>['returns'] {
  ...
}

srv.on(myAction, onMyFunction)
```

## Type Parameters

<a id="api-f"></a>

### F

`F` *extends* [`CdsFunction`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.CdsFunction.md)

## Properties

<a id="api-parameters"></a>

### parameters

```ts
parameters: {
  req: Request<F["__parameters"]>;
};
```

#### req

```ts
req: Request<F["__parameters"]>;
```

**`Beta`**

helper

***

<a id="api-returns"></a>

### returns

```ts
returns: F["__returns"];
```

**`Beta`**

helper
