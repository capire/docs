[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / env

# Variable: env

```ts
const env: {
  build: _TODO;
  folders: {
   [key: string]: string;
     app: string;
     db: string;
     fts: string;
     srv: string;
  };
  hana: _TODO;
  i18n: {
   [key: string]: any;
     default_language: string;
     folders: string[];
     languages: string[];
  };
  log: {
     als_custom_fields: Record<string, number>;
     cls_custom_fields: string[];
     levels: Record<string, Lowercase<keyof typeof levels>>;
     user: boolean;
  };
  odata: _TODO;
  profiles: string[];
  query: _TODO;
  requires: Requires;
  sql: _TODO;
} & {
[key: string]: any;
};
```

Access to the configuration for Node.js runtime and tools.
The object is the effective result of configuration merged from various sources,
filtered through the currently active profiles, thus highly dependent on the current working
directory and process environment.

## Type Declaration

### build

```ts
build: _TODO;
```

### folders

```ts
folders: {
[key: string]: string;
  app: string;
  db: string;
  fts: string;
  srv: string;
};
```

#### Index Signature

```ts
[key: string]: string
```

#### folders.app

```ts
app: string;
```

#### folders.db

```ts
db: string;
```

#### folders.fts

```ts
fts: string;
```

#### folders.srv

```ts
srv: string;
```

### hana

```ts
hana: _TODO;
```

### i18n

```ts
i18n: {
[key: string]: any;
  default_language: string;
  folders: string[];
  languages: string[];
};
```

#### Index Signature

```ts
[key: string]: any
```

#### i18n.default\_language

```ts
default_language: string;
```

#### i18n.folders

```ts
folders: string[];
```

#### i18n.languages

```ts
languages: string[];
```

### log

```ts
log: {
  als_custom_fields: Record<string, number>;
  cls_custom_fields: string[];
  levels: Record<string, Lowercase<keyof typeof levels>>;
  user: boolean;
};
```

#### log.als\_custom\_fields

```ts
als_custom_fields: Record<string, number>;
```

#### log.cls\_custom\_fields

```ts
cls_custom_fields: string[];
```

#### log.levels

```ts
levels: Record<string, Lowercase<keyof typeof levels>>;
```

#### log.user

```ts
user: boolean;
```

### odata

```ts
odata: _TODO;
```

### profiles

```ts
profiles: string[];
```

### query

```ts
query: _TODO;
```

### requires

```ts
requires: Requires;
```

### sql

```ts
sql: _TODO;
```
