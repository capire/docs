[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / middlewares

# Variable: middlewares

```ts
const middlewares: {
  add: (middleware: RequestHandler, pos?: XOR<XOR<{
     at: number;
   }, {
     after: Middlewares;
   }>, {
     before: Middlewares;
  }>) => void;
  before: RequestHandler[];
};
```

## Type Declaration

<a id="api-add"></a>

### add

```ts
add: (middleware: RequestHandler, pos?: XOR<XOR<{
  at: number;
}, {
  after: Middlewares;
}>, {
  before: Middlewares;
}>) => void;
```

#### Parameters

##### middleware

`RequestHandler`

##### pos?

`XOR`\<`XOR`\<\{
  `at`: `number`;
\}, \{
  `after`: [`Middlewares`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.Middlewares.md);
\}\>, \{
  `before`: [`Middlewares`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.Middlewares.md);
\}\>

#### Returns

`void`

<a id="api-before"></a>

### before

```ts
before: RequestHandler[];
```
