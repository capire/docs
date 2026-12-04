[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / parse

# Variable: parse

```ts
const parse: {
(cdl: string): CSN;
  cdl(cdl: string): CSN;
  cql(src: string): Query_2;
  cql(strings: TemplateStringsArray, ...params: unknown[]): Query_2;
  expr(src: string): expr;
  ref(src: string): string[];
  xpr(src: string): _xpr;
};
```

Provides a set of methods to parse a given model, query or expression.
You can also use `cds.parse()` as a shortcut to `cds.parse.cdl()`.

## Type Declaration

Shortcut to `cds.parse.cdl()`

## Parameters

### cdl

`string`

## Returns

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

<a id="api-cdl"></a>

### cdl()

```ts
cdl(cdl: string): CSN;
```

#### Parameters

##### cdl

`string`

#### Returns

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

<a id="api-cql"></a>

### cql()

#### Call Signature

```ts
cql(src: string): Query_2;
```

##### Parameters

###### src

`string`

##### Returns

`Query_2`

#### Call Signature

```ts
cql(strings: TemplateStringsArray, ...params: unknown[]): Query_2;
```

##### Parameters

###### strings

`TemplateStringsArray`

###### params

...`unknown`[]

##### Returns

`Query_2`

##### See

[capire](https://cap.cloud.sap/docs/releases/2024/dec24#cdsql-enhancements)

<a id="api-expr"></a>

### expr()

```ts
expr(src: string): expr;
```

#### Parameters

##### src

`string`

#### Returns

[`expr`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.expr.md)

<a id="api-ref"></a>

### ref()

```ts
ref(src: string): string[];
```

#### Parameters

##### src

`string`

#### Returns

`string`[]

<a id="api-xpr"></a>

### xpr()

```ts
xpr(src: string): _xpr;
```

#### Parameters

##### src

`string`

#### Returns

`_xpr`
