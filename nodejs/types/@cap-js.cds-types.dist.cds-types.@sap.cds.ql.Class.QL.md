[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / [ql](@cap-js.cds-types.dist.cds-types.@sap.cds.Namespace.ql.md) / QL

# Class: QL\<T\>

## Type Parameters

<a id="api-t"></a>

### T

`T`

## Constructors

<a id="api-constructor"></a>

### Constructor

```ts
new QL<T>(): QL<T>;
```

#### Returns

`QL`\<`T`\>

## Properties

<a id="api-create"></a>

### CREATE

```ts
CREATE: typeof CREATE;
```

***

<a id="api-delete"></a>

### DELETE

```ts
DELETE: typeof DELETE & ((...entries: object[]) => DELETE<T>) & ((entries: object[]) => DELETE<T>);
```

***

<a id="api-drop"></a>

### DROP

```ts
DROP: typeof DROP;
```

***

<a id="api-expand"></a>

### expand

```ts
expand: CXLExpand;
```

CXL helper: builds an `expand` column expression from a ref, with optional clauses.

#### See

[capire](https://cap.cloud.sap/docs/releases/2024/dec24#cdsql-enhancements)

***

<a id="api-expr"></a>

### expr

```ts
expr: CXLExpr;
```

CXL helper: creates a `{ xpr: [...] }` expression from a tagged template.

#### See

[capire](https://cap.cloud.sap/docs/releases/2024/dec24#cdsql-enhancements)

***

<a id="api-insert"></a>

### INSERT

```ts
INSERT: typeof INSERT & ((...entries: object[]) => INSERT<T>) & ((entries: object[]) => INSERT<T>);
```

***

<a id="api-orderby"></a>

### orderBy

```ts
orderBy: CXLOrderBy;
```

CXL helper: builds an `orderBy` clause from a tagged template.

#### See

[capire](https://cap.cloud.sap/docs/releases/2024/dec24#cdsql-enhancements)

***

<a id="api-ref"></a>

### ref

```ts
ref: CXLRef;
```

CXL helper: creates a `{ ref: [...] }` CQN object from a tagged template or string.

#### See

[capire](https://cap.cloud.sap/docs/releases/2024/dec24#cdsql-enhancements)

***

<a id="api-select"></a>

### SELECT

```ts
SELECT: StaticSELECT<T>;
```

***

<a id="api-update"></a>

### UPDATE

```ts
UPDATE: typeof UPDATE & TaggedTemplateQueryPart<UPDATE<any>> & (<T>(entity: T, primaryKey?: PK) => UPDATE<SingularInstanceType<T>>) & (<T>(entity: T, primaryKey?: PK) => UPDATE<InstanceType<T>>) & ((entity: Definition_2 | ref | EntityDescription, primaryKey?: PK) => UPDATE<any>) & (<T>(subject: NonConstructable<T>) => UPDATE<InstanceType<EntityClassFromInstance<T>>>) & (<T>(entity: T, primaryKey?: PK) => UPDATE<T>);
```

***

<a id="api-upsert"></a>

### UPSERT

```ts
UPSERT: typeof UPSERT & ((...entries: object[]) => UPSERT<T>) & ((entries: object[]) => UPSERT<T>);
```

***

<a id="api-val"></a>

### val

```ts
val: CXLVal;
```

CXL helper: creates a `{ val: ... }` CQN object.

#### See

[capire](https://cap.cloud.sap/docs/releases/2024/dec24#cdsql-enhancements)

***

<a id="api-where"></a>

### where

```ts
where: CXLWhere;
```

CXL helper: builds a `where` predicate from a tagged template.

#### See

[capire](https://cap.cloud.sap/docs/releases/2024/dec24#cdsql-enhancements)
