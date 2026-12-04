[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / test

# Variable: test

```ts
const test: {
  (dirname: string): Test;
  (command: string, ...args: string[]): Test;
  log: Test["log"];
  Test: typeof Test;
  in(dirname: string): Test;
};
```

## Type Declaration

## Call Signature

```ts
(dirname: string): Test;
```

### Parameters

#### dirname

`string`

### Returns

`Test`

### See

[capire docs](https://cap.cloud.sap/docs/node.js/cds-test#class-cds-test-test)

## Call Signature

```ts
(command: string, ...args: string[]): Test;
```

### Parameters

#### command

`string`

#### args

...`string`[]

### Returns

`Test`

### See

[capire docs](https://cap.cloud.sap/docs/node.js/cds-test#class-cds-test-test)

<a id="api-log"></a>

### log

```ts
log: Test["log"];
```

<a id="api-test"></a>

### Test

```ts
Test: typeof Test;
```

<a id="api-in"></a>

### in()

```ts
in(dirname: string): Test;
```

#### Parameters

##### dirname

`string`

#### Returns

`Test`
