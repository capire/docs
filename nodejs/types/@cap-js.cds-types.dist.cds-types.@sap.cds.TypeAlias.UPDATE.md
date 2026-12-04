[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / UPDATE

# Type Alias: UPDATE

```ts
type UPDATE = {
  UPDATE: {
     data: {
      [key: string]: expr;
     };
     entity: ref | name;
     where?: predicate;
  };
};
```

## Properties

<a id="api-update"></a>

### UPDATE

```ts
UPDATE: {
  data: {
   [key: string]: expr;
  };
  entity: ref | name;
  where?: predicate;
};
```

#### data

```ts
data: {
[key: string]: expr;
};
```

##### Index Signature

```ts
[key: string]: expr
```

#### entity

```ts
entity: ref | name;
```

#### where?

```ts
where?: predicate;
```
