[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / CXLRef

# Type Alias: CXLRef

```ts
type CXLRef = TaggedTemplateQueryPart<CQN.ref> & ((path: string) => CQN.ref);
```

CXL helper that creates a `{ ref: string[] }` object from a tagged template string
