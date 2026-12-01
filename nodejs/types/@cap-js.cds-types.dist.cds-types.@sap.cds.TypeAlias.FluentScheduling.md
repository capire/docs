[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / FluentScheduling

# Type Alias: FluentScheduling\<O *extends* keyof `FluentScheduling` = `never`\>

```ts
type FluentScheduling<O extends keyof FluentScheduling = never> = {
  after: <T>(t: number | string, u?: string) => Promise<T> & Omit<FluentScheduling<O | "after">, O | "after">;
  as: <T>(name: string) => Promise<T> & Omit<FluentScheduling<O | "as">, O | "as">;
  every: <T>(t: number | string, u?: string) => Promise<T> & Omit<FluentScheduling<O | "every">, O | "every">;
};
```

## Type Parameters

<a id="api-o"></a>

### O

`O` *extends* keyof `FluentScheduling` = `never`

## Properties

<a id="api-after"></a>

### after

```ts
after: <T>(t: number | string, u?: string) => Promise<T> & Omit<FluentScheduling<O | "after">, O | "after">;
```

#### Type Parameters

##### T

`T` = `any`

#### Parameters

##### t

`number` \| `string`

##### u?

`string`

#### Returns

`Promise`\<`T`\> & `Omit`\<`FluentScheduling`\<`O` \| `"after"`\>, `O` \| `"after"`\>

***

<a id="api-as"></a>

### as

```ts
as: <T>(name: string) => Promise<T> & Omit<FluentScheduling<O | "as">, O | "as">;
```

#### Type Parameters

##### T

`T` = `any`

#### Parameters

##### name

`string`

#### Returns

`Promise`\<`T`\> & `Omit`\<`FluentScheduling`\<`O` \| `"as"`\>, `O` \| `"as"`\>

***

<a id="api-every"></a>

### every

```ts
every: <T>(t: number | string, u?: string) => Promise<T> & Omit<FluentScheduling<O | "every">, O | "every">;
```

#### Type Parameters

##### T

`T` = `any`

#### Parameters

##### t

`number` \| `string`

##### u?

`string`

#### Returns

`Promise`\<`T`\> & `Omit`\<`FluentScheduling`\<`O` \| `"every"`\>, `O` \| `"every"`\>
