[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / SELECT

# Type Alias: SELECT

```ts
type SELECT = {
  SELECT: {
     columns?: column_expr[];
     count?: boolean;
     distinct?: true;
     excluding?: string[];
     forShareLock?: {
        wait: number;
     };
     forUpdate?: {
        wait: number;
     };
     from: source;
     groupBy?: expr[];
     having?: predicate;
     limit?: {
        offset: val;
        rows: val;
     };
     mixin?: {
      [key: string]: expr;
     };
     one?: boolean;
     orderBy?: ordering_term[];
     search?: predicate;
     where?: predicate;
  };
};
```

## Properties

<a id="api-select"></a>

### SELECT

```ts
SELECT: {
  columns?: column_expr[];
  count?: boolean;
  distinct?: true;
  excluding?: string[];
  forShareLock?: {
     wait: number;
  };
  forUpdate?: {
     wait: number;
  };
  from: source;
  groupBy?: expr[];
  having?: predicate;
  limit?: {
     offset: val;
     rows: val;
  };
  mixin?: {
   [key: string]: expr;
  };
  one?: boolean;
  orderBy?: ordering_term[];
  search?: predicate;
  where?: predicate;
};
```

#### columns?

```ts
columns?: column_expr[];
```

#### count?

```ts
count?: boolean;
```

#### distinct?

```ts
distinct?: true;
```

#### excluding?

```ts
excluding?: string[];
```

#### forShareLock?

```ts
forShareLock?: {
  wait: number;
};
```

##### forShareLock.wait

```ts
wait: number;
```

#### forUpdate?

```ts
forUpdate?: {
  wait: number;
};
```

##### forUpdate.wait

```ts
wait: number;
```

#### from

```ts
from: source;
```

#### groupBy?

```ts
groupBy?: expr[];
```

#### having?

```ts
having?: predicate;
```

#### limit?

```ts
limit?: {
  offset: val;
  rows: val;
};
```

##### limit.offset

```ts
offset: val;
```

##### limit.rows

```ts
rows: val;
```

#### mixin?

```ts
mixin?: {
[key: string]: expr;
};
```

##### Index Signature

```ts
[key: string]: expr
```

#### one?

```ts
one?: boolean;
```

#### orderBy?

```ts
orderBy?: ordering_term[];
```

#### search?

```ts
search?: predicate;
```

#### where?

```ts
where?: predicate;
```
