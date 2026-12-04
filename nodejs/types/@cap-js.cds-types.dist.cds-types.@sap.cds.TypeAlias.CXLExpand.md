[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / CXLExpand

# Type Alias: CXLExpand

```ts
type CXLExpand = (ref: CQN.ref, ...clauses: (
  | predicate
  | {
  nulls?: "first" | "last";
  sort?: "asc" | "desc";
}[]
  | column_expr[])[]) => column_expr & {
  expand: column_expr[];
};
```

CXL helper that produces an expanded column expression (subselect on association/composition)

## Parameters

### ref

`CQN.ref`

### clauses

...(
  \| [`predicate`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.predicate.md)
  \| \{
  `nulls?`: `"first"` \| `"last"`;
  `sort?`: `"asc"` \| `"desc"`;
\}[]
  \| [`column_expr`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.column_expr.md)[])[]

## Returns

[`column_expr`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.column_expr.md) & \{
  `expand`: [`column_expr`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.column_expr.md)[];
\}
