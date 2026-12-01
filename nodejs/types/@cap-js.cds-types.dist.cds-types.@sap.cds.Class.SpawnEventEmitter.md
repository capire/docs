[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / SpawnEventEmitter

# Class: SpawnEventEmitter

## Constructors

<a id="api-constructor"></a>

### Constructor

```ts
new SpawnEventEmitter(): SpawnEventEmitter;
```

#### Returns

`SpawnEventEmitter`

## Properties

<a id="api-timer"></a>

### timer

```ts
timer: any;
```

## Methods

<a id="api-emit"></a>

### emit()

```ts
emit<U extends keyof SpawnEvents>(event: U, ...args: Parameters<SpawnEvents[U]>): boolean;
```

#### Type Parameters

<a id="api-u"></a>

##### U

`U` *extends* keyof [`SpawnEvents`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.SpawnEvents.md)

#### Parameters

##### event

`U`

##### args

...`Parameters`\<[`SpawnEvents`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.SpawnEvents.md)\[`U`\]\>

#### Returns

`boolean`

***

<a id="api-on"></a>

### on()

```ts
on<U extends keyof SpawnEvents>(event: U, listener: SpawnEvents[U]): this;
```

#### Type Parameters

<a id="api-u-1"></a>

##### U

`U` *extends* keyof [`SpawnEvents`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.SpawnEvents.md)

#### Parameters

##### event

`U`

##### listener

[`SpawnEvents`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.SpawnEvents.md)\[`U`\]

#### Returns

`this`
