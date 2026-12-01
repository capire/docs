[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / INSERT

# Type Alias: INSERT

```ts
type INSERT = {
  INSERT: {
     columns: string[];
     entries: data[];
     from: SELECT;
     into: ref | name;
     rows: primitive[][];
     values: primitive[];
  };
};
```

## Properties

<a id="api-insert"></a>

### INSERT

```ts
INSERT: {
  columns: string[];
  entries: data[];
  from: SELECT;
  into: ref | name;
  rows: primitive[][];
  values: primitive[];
};
```

#### columns

```ts
columns: string[];
```

#### entries

```ts
entries: data[];
```

#### from

```ts
from: SELECT;
```

#### into

```ts
into: ref | name;
```

#### rows

```ts
rows: primitive[][];
```

#### values

```ts
values: primitive[];
```
