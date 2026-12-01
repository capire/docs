[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / [csn](@cap-js.cds-types.dist.cds-types.@sap.cds.Namespace.csn.md) / CSN

# Interface: CSN

A parsed CDS model in CSN object notation.

## Properties

<a id="api-sources"></a>

### $sources?

```ts
$sources?: string[];
```

The names of the files from which this model has been loaded.

***

<a id="api-definitions"></a>

### definitions?

```ts
definitions?: Record<string, Definition>;
```

All definitions in the model including those from imported models.

***

<a id="api-extensions"></a>

### extensions?

```ts
extensions?: Extension[];
```

All extensions in the model including those from imported models.
Not available after extensions have been applied.

***

<a id="api-namespace"></a>

### namespace?

```ts
namespace?: string;
```

The assigned namespace. If parsed from multiple sources,
this is the topmost model's namespace, if any, not the
ones of imported models.

***

<a id="api-requires"></a>

### requires?

```ts
requires?: string[];
```

The list of usings in this parsed model. Not available after
imports have been resolved into a merged model.
