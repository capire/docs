[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / linked

# Variable: linked

```ts
const linked: {
(model: CSN): LinkedCSN;
  classes: typeof classes;
  LinkedCSN: linked_2.LinkedCSN;
  LinkedDefinitions: IterableMap<linked_2.classes.any_>;
};
```

## Type Declaration

Turns the given plain CSN model into a linked model

## Parameters

### model

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

## Returns

`LinkedCSN`

## See

[capire](https://cap.cloud.sap/docs/node.js/cds-reflect)

<a id="api-classes"></a>

### classes

```ts
classes: typeof classes;
```

Base classes of linked definitions from reflected models.

#### See

[capire](https://cap.cloud.sap/docs/node.js/cds-reflect#cds-builtin-classes)

<a id="api-linkedcsn"></a>

### LinkedCSN

```ts
LinkedCSN: linked_2.LinkedCSN;
```

#### See

[capire](https://cap.cloud.sap/docs/node.js/cds-reflect#linked-csn)

<a id="api-linkeddefinitions"></a>

### LinkedDefinitions

```ts
LinkedDefinitions: IterableMap<linked_2.classes.any_>;
```

#### See

[capire](https://cap.cloud.sap/docs/node.js/cds-reflect#iterable)
