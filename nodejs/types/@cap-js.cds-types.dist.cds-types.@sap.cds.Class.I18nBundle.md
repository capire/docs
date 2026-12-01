[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / I18nBundle

# Class: I18nBundle

## Constructors

<a id="api-constructor"></a>

### Constructor

```ts
new I18nBundle(options: I18nFilesOptions): I18nBundle;
```

#### Parameters

##### options

[`I18nFilesOptions`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.I18nFilesOptions.md)

#### Returns

`I18nBundle`

## Properties

<a id="api-files"></a>

### files

```ts
files: I18nFiles;
```

## Accessors

<a id="api-defaults"></a>

### defaults

#### Get Signature

```ts
get defaults(): Record<string, string>;
```

##### Returns

`Record`\<`string`, `string`\>

***

<a id="api-fallback"></a>

### fallback

#### Get Signature

```ts
get fallback(): Record<string, string>;
```

##### Returns

`Record`\<`string`, `string`\>

## Methods

<a id="api-all"></a>

### all()

```ts
all(): Record<string, Texts>;
```

#### Returns

`Record`\<`string`, [`Texts`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.Texts.md)\>

***

<a id="api-at"></a>

### at()

```ts
at(
   key: string | number | object, 
   locale?: string | object, 
   args?: object
): string | undefined;
```

#### Parameters

##### key

`string` \| `number` \| `object`

##### locale?

`string` \| `object`

##### args?

`object`

#### Returns

`string` \| `undefined`

***

<a id="api-for"></a>

### for()

```ts
for(
   key: string | number | object, 
   locale?: string | object, 
   args?: object
): string | undefined;
```

#### Parameters

##### key

`string` \| `number` \| `object`

##### locale?

`string` \| `object`

##### args?

`object`

#### Returns

`string` \| `undefined`

***

<a id="api-key4"></a>

### key4()

```ts
key4(definition: entity): string;
```

#### Parameters

##### definition

[`entity`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.entity.md)

#### Returns

`string`

***

<a id="api-texts4"></a>

### texts4()

```ts
texts4(locale: string): Texts;
```

#### Parameters

##### locale

`string`

#### Returns

[`Texts`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.Texts.md)

***

<a id="api-translations4"></a>

### translations4()

#### Call Signature

```ts
translations4(...locales: string[]): {
[locale: string]: Texts;
};
```

##### Parameters

###### locales

...`string`[]

##### Returns

```ts
{
[locale: string]: Texts;
}
```

#### Call Signature

```ts
translations4(locale: "all"): {
[locale: string]: Texts;
};
```

##### Parameters

###### locale

`"all"`

##### Returns

```ts
{
[locale: string]: Texts;
}
```
