[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / [csn](@cap-js.cds-types.dist.cds-types.@sap.cds.Namespace.csn.md) / Extension

# Type Alias: Extension

```ts
type Extension = {
  elements?: {
   [name: string]: Element;
  };
  extend: FQN;
  includes?: FQN[];
};
```

Extensions capture `extend Foo with { ... }` directives.

## Properties

<a id="api-elements"></a>

### elements?

```ts
elements?: {
[name: string]: Element;
};
```

#### Index Signature

```ts
[name: string]: Element
```

***

<a id="api-extend"></a>

### extend

```ts
extend: FQN;
```

***

<a id="api-includes"></a>

### includes?

```ts
includes?: FQN[];
```
