[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / Privileged

# Class: Privileged

Subclass for executing code with superuser privileges.

## Extends

- [`User`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.User.md)

## Constructors

<a id="api-constructor"></a>

### Constructor

```ts
new Privileged(): Privileged;
```

#### Returns

`Privileged`

#### Overrides

[`User`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.User.md).[`constructor`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.User.md#api-constructor)

## Properties

<a id="api-attr"></a>

### attr

```ts
attr: Record<string, string>;
```

#### Inherited from

[`User`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.User.md).[`attr`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.User.md#api-attr)

***

<a id="api-authinfo"></a>

### authInfo?

```ts
authInfo?: SecurityContext<Service, Token>;
```

#### Inherited from

[`User`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.User.md).[`authInfo`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.User.md#api-authinfo)

***

<a id="api-id"></a>

### id

```ts
id: string;
```

#### Inherited from

[`User`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.User.md).[`id`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.User.md#api-id)

***

<a id="api-locale"></a>

### ~~locale~~

```ts
locale: string;
```

#### Deprecated

Use https://cap.cloud.sap/docs/node.js/events#locale instead

#### Inherited from

[`User`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.User.md).[`locale`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.User.md#api-locale)

***

<a id="api-roles"></a>

### roles

```ts
roles: string[] | Record<string, string>;
```

#### Inherited from

[`User`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.User.md).[`roles`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.User.md#api-roles)

***

<a id="api-tenant"></a>

### ~~tenant~~

```ts
tenant: string | undefined;
```

#### Deprecated

Use https://cap.cloud.sap/docs/node.js/events#tenant instead

#### Inherited from

[`User`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.User.md).[`tenant`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.User.md#api-tenant)

***

<a id="api-anonymous"></a>

### anonymous

```ts
static anonymous: Anonymous;
```

#### Inherited from

[`User`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.User.md).[`anonymous`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.User.md#api-anonymous)

***

<a id="api-anonymous-1"></a>

### Anonymous

```ts
static Anonymous: typeof Anonymous;
```

#### Inherited from

[`User`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.User.md).[`Anonymous`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.User.md#api-anonymous-1)

***

<a id="api-default"></a>

### default

```ts
static default: User;
```

#### Inherited from

[`User`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.User.md).[`default`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.User.md#api-default)

***

<a id="api-privileged"></a>

### privileged

```ts
static privileged: Privileged;
```

#### Inherited from

[`User`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.User.md).[`privileged`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.User.md#api-privileged)

***

<a id="api-privileged-1"></a>

### Privileged

```ts
static Privileged: typeof Privileged;
```

#### Inherited from

[`User`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.User.md).[`Privileged`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.User.md#api-privileged-1)

## Methods

<a id="api-is"></a>

### is()

```ts
is(): boolean;
```

#### Returns

`boolean`

#### Overrides

[`User`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.User.md).[`is`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.User.md#api-is)
