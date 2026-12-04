[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / I18nFacade

# Interface: I18nFacade

## Properties

<a id="api-bundle"></a>

### Bundle

```ts
Bundle: typeof I18nBundle;
```

***

<a id="api-facade"></a>

### Facade

```ts
Facade: I18nFacade;
```

***

<a id="api-files"></a>

### Files

```ts
Files: typeof I18nFiles;
```

## Accessors

<a id="api-file"></a>

### file

#### Get Signature

```ts
get file(): string;
```

##### Returns

`string`

***

<a id="api-folders"></a>

### folders

#### Get Signature

```ts
get folders(): string[];
```

##### Returns

`string`[]

***

<a id="api-labels"></a>

### labels

#### Get Signature

```ts
get labels(): I18nBundle;
```

##### Returns

[`I18nBundle`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.I18nBundle.md)

***

<a id="api-messages"></a>

### messages

#### Get Signature

```ts
get messages(): I18nBundle;
```

##### Returns

[`I18nBundle`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.I18nBundle.md)

## Methods

<a id="api-bundle4"></a>

### bundle4()

#### Call Signature

```ts
bundle4(file: string, options?: I18nFilesOptions): I18nBundle;
```

##### Parameters

###### file

`string`

###### options?

[`I18nFilesOptions`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.I18nFilesOptions.md)

##### Returns

[`I18nBundle`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.I18nBundle.md)

#### Call Signature

```ts
bundle4(model: CSN): I18nBundle;
```

##### Parameters

###### model

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

##### Returns

[`I18nBundle`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.I18nBundle.md)
