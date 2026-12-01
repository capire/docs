[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / cli

# Variable: cli

```ts
const cli: 
  | {
  argv?: string[];
  command?: CliCommands;
  options?: Record<string, any>;
}
  | undefined;
```

The parsed effective `cds` CLI command and arguments.
May be undefined if not started from the `cds` CLI.

## Union Members

### Type Literal

```ts
{
  argv?: string[];
  command?: CliCommands;
  options?: Record<string, any>;
}
```

#### argv?

```ts
argv?: string[];
```

Positional arguments

#### command?

```ts
command?: CliCommands;
```

Basic command like `serve`

#### options?

```ts
options?: Record<string, any>;
```

Named arguments

***

`undefined`

## See

https://cap.cloud.sap/docs/node.js/cds-facade#cds-cli
