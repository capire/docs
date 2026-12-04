[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@sap/cds-dk/lib/build](@sap.cds-dk.lib.build.md) / BuildOptions

# Type Alias: BuildOptions

```ts
type BuildOptions = {
  clean?: boolean;
  dest?: PathLike;
  for?:   | BuildFor
     | string & {
   };
  model?: string[];
  root?: PathLike;
  src?: PathLike;
  tasks?: Task[];
} & {
[key: string]: unknown;
};
```

## Type Parameters

## Type Declaration

### clean?

```ts
clean?: boolean;
```

### dest?

```ts
dest?: PathLike;
```

### for?

```ts
for?: 
  | BuildFor
  | string & {
};
```

### model?

```ts
model?: string[];
```

### root?

```ts
root?: PathLike;
```

### src?

```ts
src?: PathLike;
```

### tasks?

```ts
tasks?: Task[];
```
