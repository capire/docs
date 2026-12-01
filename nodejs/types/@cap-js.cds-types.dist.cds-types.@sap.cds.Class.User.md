[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / User

# Class: User

Represents the user in a given context.

## See

[capire docs](https://cap.cloud.sap/docs/node.js/authentication#cds-user)

## Extended by

- [`Anonymous`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Anonymous.md)
- [`Privileged`](@cap-js.cds-types.dist.cds-types.@sap.cds.Class.Privileged.md)

## Constructors

<a id="api-constructor"></a>

### Constructor

```ts
new User(obj?: 
  | string
  | User
  | {
  attr: Record<string, string>;
  authInfo?: SecurityContext<Service, Token>;
  id: string;
  roles: string[] | Record<string, string>;
}): User;
```

#### Parameters

##### obj?

  \| `string`
  \| `User`
  \| \{
  `attr`: `Record`\<`string`, `string`\>;
  `authInfo?`: `SecurityContext`\<`Service`, `Token`\>;
  `id`: `string`;
  `roles`: `string`[] \| `Record`\<`string`, `string`\>;
\}

#### Returns

`User`

## Properties

<a id="api-attr"></a>

### attr

```ts
attr: Record<string, string>;
```

***

<a id="api-authinfo"></a>

### authInfo?

```ts
authInfo?: SecurityContext<Service, Token>;
```

***

<a id="api-id"></a>

### id

```ts
id: string;
```

***

<a id="api-locale"></a>

### ~~locale~~

```ts
locale: string;
```

#### Deprecated

Use https://cap.cloud.sap/docs/node.js/events#locale instead

***

<a id="api-roles"></a>

### roles

```ts
roles: string[] | Record<string, string>;
```

***

<a id="api-tenant"></a>

### ~~tenant~~

```ts
tenant: string | undefined;
```

#### Deprecated

Use https://cap.cloud.sap/docs/node.js/events#tenant instead

***

<a id="api-anonymous"></a>

### anonymous

```ts
static anonymous: Anonymous;
```

***

<a id="api-anonymous-1"></a>

### Anonymous

```ts
static Anonymous: typeof Anonymous;
```

***

<a id="api-default"></a>

### default

```ts
static default: User;
```

***

<a id="api-privileged"></a>

### privileged

```ts
static privileged: Privileged;
```

***

<a id="api-privileged-1"></a>

### Privileged

```ts
static Privileged: typeof Privileged;
```

## Methods

<a id="api-is"></a>

### is()

```ts
is(role: string): boolean;
```

#### Parameters

##### role

`string`

#### Returns

`boolean`
