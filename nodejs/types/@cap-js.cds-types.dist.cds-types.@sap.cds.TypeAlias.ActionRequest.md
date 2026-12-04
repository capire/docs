[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / ActionRequest

# Type Alias: ActionRequest\<P, S\>

```ts
type ActionRequest<P, S> = Omit<Request, "data" | "subject"> & {
  data: P;
  subject: S;
};
```

## Type Parameters

<a id="api-p"></a>

### P

`P`

<a id="api-s"></a>

### S

`S`

## Type Declaration

### data

```ts
data: P;
```

### subject

```ts
subject: S;
```
