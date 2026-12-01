[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / utils

# Variable: utils

```ts
const utils: {
  colors: {
     bg: {
        BLACK: "\u001b[40m" | "";
        BLUE: "\u001b[44m" | "";
        CYAN: "\u001b[46m" | "";
        DEFAULT: "\u001b[49m" | "";
        GREEN: "\u001b[42m" | "";
        LIGHT_BLUE: "\u001b[104m" | "";
        LIGHT_CYAN: "\u001b[106m" | "";
        LIGHT_GRAY: "\u001b[100m" | "";
        LIGHT_GREEN: "\u001b[102m" | "";
        LIGHT_PINK: "\u001b[105m" | "";
        LIGHT_RED: "\u001b[101m" | "";
        LIGHT_WHITE: "\u001b[107m" | "";
        LIGHT_YELLOW: "\u001b[103m" | "";
        PINK: "\u001b[45m" | "";
        RED: "\u001b[41m" | "";
        WHITE: "\u001b[47m" | "";
        YELLOW: "\u001b[43m" | "";
     };
     BLACK: "\u001b[30m" | "";
     BLINK: "\u001b[5m" | "";
     BLUE: "\u001b[34m" | "";
     BOLD: "\u001b[1m" | "";
     BRIGHT: "\u001b[1m" | "";
     CYAN: "\u001b[36m" | "";
     DEFAULT: "\u001b[39m" | "";
     DIMMED: "\u001b[2m" | "";
     enabled: boolean;
     FLASH: "\u001b[6m" | "";
     GRAY: "\u001b[90m" | "";
     GREEN: "\u001b[32m" | "";
     INVERT: "\u001b[7m" | "";
     ITALIC: "\u001b[3m" | "";
     LIGHT_BLUE: "\u001b[94m" | "";
     LIGHT_CYAN: "\u001b[96m" | "";
     LIGHT_GRAY: "\u001b[37m" | "";
     LIGHT_GREEN: "\u001b[92m" | "";
     LIGHT_PINK: "\u001b[95m" | "";
     LIGHT_RED: "\u001b[91m" | "";
     LIGHT_YELLOW: "\u001b[93m" | "";
     PINK: "\u001b[35m" | "";
     RED: "\u001b[31m" | "";
     RESET: "\u001b[0m";
     UNDER: "\u001b[4m" | "";
     WHITE: "\u001b[97m" | "";
     YELLOW: "\u001b[33m" | "";
  };
  copy: {
     (src: string): {
     to(...dst: string[]): Promise<Promise<void>>;
   };
     (dst: string, src: string): Promise<Promise<void>>;
  };
  fs: __module;
  inspect: inspect;
  mkdirp: (...path: string[]) => Promise<string>;
  path: __module;
  rimraf: (...path: string[]) => Promise<ReturnType<promises.rm>>;
  rm: (...path: string[]) => Promise<ReturnType<promises.rm>>;
  rmdir: (...path: string[]) => Promise<ReturnType<promises.rm>>;
  write: {
     (data: object): {
     to(...file: string[]): Promise<Promise<void>>;
   };
     (file: string, data: object): Promise<Promise<void>>;
  };
  decodeURI(input: string): string;
  decodeURIComponent(input: string): string;
  exists(file: string): boolean;
  isdir(file: string): string;
  isfile(file: string): string;
  local(filename: string): string;
  ms4(ts: string | number, unit?: TimeUnit): number;
  read(file: string): Promise<object | Buffer<ArrayBufferLike>>;
  uuid(): string;
};
```

Provides a set of utility functions

## Type Declaration

<a id="api-colors"></a>

### colors

```ts
colors: {
  bg: {
     BLACK: "\u001b[40m" | "";
     BLUE: "\u001b[44m" | "";
     CYAN: "\u001b[46m" | "";
     DEFAULT: "\u001b[49m" | "";
     GREEN: "\u001b[42m" | "";
     LIGHT_BLUE: "\u001b[104m" | "";
     LIGHT_CYAN: "\u001b[106m" | "";
     LIGHT_GRAY: "\u001b[100m" | "";
     LIGHT_GREEN: "\u001b[102m" | "";
     LIGHT_PINK: "\u001b[105m" | "";
     LIGHT_RED: "\u001b[101m" | "";
     LIGHT_WHITE: "\u001b[107m" | "";
     LIGHT_YELLOW: "\u001b[103m" | "";
     PINK: "\u001b[45m" | "";
     RED: "\u001b[41m" | "";
     WHITE: "\u001b[47m" | "";
     YELLOW: "\u001b[43m" | "";
  };
  BLACK: "\u001b[30m" | "";
  BLINK: "\u001b[5m" | "";
  BLUE: "\u001b[34m" | "";
  BOLD: "\u001b[1m" | "";
  BRIGHT: "\u001b[1m" | "";
  CYAN: "\u001b[36m" | "";
  DEFAULT: "\u001b[39m" | "";
  DIMMED: "\u001b[2m" | "";
  enabled: boolean;
  FLASH: "\u001b[6m" | "";
  GRAY: "\u001b[90m" | "";
  GREEN: "\u001b[32m" | "";
  INVERT: "\u001b[7m" | "";
  ITALIC: "\u001b[3m" | "";
  LIGHT_BLUE: "\u001b[94m" | "";
  LIGHT_CYAN: "\u001b[96m" | "";
  LIGHT_GRAY: "\u001b[37m" | "";
  LIGHT_GREEN: "\u001b[92m" | "";
  LIGHT_PINK: "\u001b[95m" | "";
  LIGHT_RED: "\u001b[91m" | "";
  LIGHT_YELLOW: "\u001b[93m" | "";
  PINK: "\u001b[35m" | "";
  RED: "\u001b[31m" | "";
  RESET: "\u001b[0m";
  UNDER: "\u001b[4m" | "";
  WHITE: "\u001b[97m" | "";
  YELLOW: "\u001b[33m" | "";
};
```

#### Since

8.3.0

#### See

https://cap.cloud.sap/docs/node.js/cds-utils#colors

#### colors.bg

```ts
bg: {
  BLACK: "\u001b[40m" | "";
  BLUE: "\u001b[44m" | "";
  CYAN: "\u001b[46m" | "";
  DEFAULT: "\u001b[49m" | "";
  GREEN: "\u001b[42m" | "";
  LIGHT_BLUE: "\u001b[104m" | "";
  LIGHT_CYAN: "\u001b[106m" | "";
  LIGHT_GRAY: "\u001b[100m" | "";
  LIGHT_GREEN: "\u001b[102m" | "";
  LIGHT_PINK: "\u001b[105m" | "";
  LIGHT_RED: "\u001b[101m" | "";
  LIGHT_WHITE: "\u001b[107m" | "";
  LIGHT_YELLOW: "\u001b[103m" | "";
  PINK: "\u001b[45m" | "";
  RED: "\u001b[41m" | "";
  WHITE: "\u001b[47m" | "";
  YELLOW: "\u001b[43m" | "";
};
```

#### colors.bg.BLACK

```ts
BLACK: "\u001b[40m" | "";
```

#### colors.bg.BLUE

```ts
BLUE: "\u001b[44m" | "";
```

#### colors.bg.CYAN

```ts
CYAN: "\u001b[46m" | "";
```

#### colors.bg.DEFAULT

```ts
DEFAULT: "\u001b[49m" | "";
```

#### colors.bg.GREEN

```ts
GREEN: "\u001b[42m" | "";
```

#### colors.bg.LIGHT\_BLUE

```ts
LIGHT_BLUE: "\u001b[104m" | "";
```

#### colors.bg.LIGHT\_CYAN

```ts
LIGHT_CYAN: "\u001b[106m" | "";
```

#### colors.bg.LIGHT\_GRAY

```ts
LIGHT_GRAY: "\u001b[100m" | "";
```

#### colors.bg.LIGHT\_GREEN

```ts
LIGHT_GREEN: "\u001b[102m" | "";
```

#### colors.bg.LIGHT\_PINK

```ts
LIGHT_PINK: "\u001b[105m" | "";
```

#### colors.bg.LIGHT\_RED

```ts
LIGHT_RED: "\u001b[101m" | "";
```

#### colors.bg.LIGHT\_WHITE

```ts
LIGHT_WHITE: "\u001b[107m" | "";
```

#### colors.bg.LIGHT\_YELLOW

```ts
LIGHT_YELLOW: "\u001b[103m" | "";
```

#### colors.bg.PINK

```ts
PINK: "\u001b[45m" | "";
```

#### colors.bg.RED

```ts
RED: "\u001b[41m" | "";
```

#### colors.bg.WHITE

```ts
WHITE: "\u001b[47m" | "";
```

#### colors.bg.YELLOW

```ts
YELLOW: "\u001b[43m" | "";
```

#### colors.BLACK

```ts
BLACK: "\u001b[30m" | "";
```

#### colors.BLINK

```ts
BLINK: "\u001b[5m" | "";
```

#### colors.BLUE

```ts
BLUE: "\u001b[34m" | "";
```

#### colors.BOLD

```ts
BOLD: "\u001b[1m" | "";
```

#### colors.BRIGHT

```ts
BRIGHT: "\u001b[1m" | "";
```

#### colors.CYAN

```ts
CYAN: "\u001b[36m" | "";
```

#### colors.DEFAULT

```ts
DEFAULT: "\u001b[39m" | "";
```

#### colors.DIMMED

```ts
DIMMED: "\u001b[2m" | "";
```

#### colors.enabled

```ts
enabled: boolean;
```

#### colors.FLASH

```ts
FLASH: "\u001b[6m" | "";
```

#### colors.GRAY

```ts
GRAY: "\u001b[90m" | "";
```

#### colors.GREEN

```ts
GREEN: "\u001b[32m" | "";
```

#### colors.INVERT

```ts
INVERT: "\u001b[7m" | "";
```

#### colors.ITALIC

```ts
ITALIC: "\u001b[3m" | "";
```

#### colors.LIGHT\_BLUE

```ts
LIGHT_BLUE: "\u001b[94m" | "";
```

#### colors.LIGHT\_CYAN

```ts
LIGHT_CYAN: "\u001b[96m" | "";
```

#### colors.LIGHT\_GRAY

```ts
LIGHT_GRAY: "\u001b[37m" | "";
```

#### colors.LIGHT\_GREEN

```ts
LIGHT_GREEN: "\u001b[92m" | "";
```

#### colors.LIGHT\_PINK

```ts
LIGHT_PINK: "\u001b[95m" | "";
```

#### colors.LIGHT\_RED

```ts
LIGHT_RED: "\u001b[91m" | "";
```

#### colors.LIGHT\_YELLOW

```ts
LIGHT_YELLOW: "\u001b[93m" | "";
```

#### colors.PINK

```ts
PINK: "\u001b[35m" | "";
```

#### colors.RED

```ts
RED: "\u001b[31m" | "";
```

#### colors.RESET

```ts
RESET: "\u001b[0m";
```

#### colors.UNDER

```ts
UNDER: "\u001b[4m" | "";
```

#### colors.WHITE

```ts
WHITE: "\u001b[97m" | "";
```

#### colors.YELLOW

```ts
YELLOW: "\u001b[33m" | "";
```

<a id="api-copy"></a>

### copy

```ts
copy: {
  (src: string): {
  to(...dst: string[]): Promise<Promise<void>>;
};
  (dst: string, src: string): Promise<Promise<void>>;
};
```

#### Call Signature

```ts
(src: string): {
  to(...dst: string[]): Promise<Promise<void>>;
};
```

##### Parameters

###### src

`string`

##### Returns

```ts
{
  to(...dst: string[]): Promise<Promise<void>>;
}
```

###### to()

```ts
to(...dst: string[]): Promise<Promise<void>>;
```

###### Parameters

###### dst

...`string`[]

###### Returns

`Promise`\<`Promise`\<`void`\>\>

#### Call Signature

```ts
(dst: string, src: string): Promise<Promise<void>>;
```

##### Parameters

###### dst

`string`

###### src

`string`

##### Returns

`Promise`\<`Promise`\<`void`\>\>

#### See

https://cap.cloud.sap/docs/node.js/cds-utils#async-copy-src-to-dst

<a id="api-fs"></a>

### fs

```ts
fs: __module;
```

Shortcut for require("fs")

<a id="api-inspect"></a>

### inspect

```ts
inspect: inspect;
```

Shortcut for require("util").inspect

<a id="api-mkdirp"></a>

### mkdirp

```ts
mkdirp: (...path: string[]) => Promise<string>;
```

#### Parameters

##### path

...`string`[]

#### Returns

`Promise`\<`string`\>

#### See

https://cap.cloud.sap/docs/node.js/cds-utils#async-mkdirp-path

<a id="api-path"></a>

### path

```ts
path: __module;
```

Shortcut for require("path")

<a id="api-rimraf"></a>

### rimraf

```ts
rimraf: (...path: string[]) => Promise<ReturnType<promises.rm>>;
```

#### Parameters

##### path

...`string`[]

#### Returns

`Promise`\<`ReturnType`\<`promises.rm`\>\>

#### See

https://cap.cloud.sap/docs/node.js/cds-utils#async-rimraf-path

<a id="api-rm"></a>

### rm

```ts
rm: (...path: string[]) => Promise<ReturnType<promises.rm>>;
```

#### Parameters

##### path

...`string`[]

#### Returns

`Promise`\<`ReturnType`\<`promises.rm`\>\>

#### See

https://cap.cloud.sap/docs/node.js/cds-utils#async-rm-path

<a id="api-rmdir"></a>

### rmdir

```ts
rmdir: (...path: string[]) => Promise<ReturnType<promises.rm>>;
```

#### Parameters

##### path

...`string`[]

#### Returns

`Promise`\<`ReturnType`\<`promises.rm`\>\>

#### See

https://cap.cloud.sap/docs/node.js/cds-utils#async-rmdir-path

<a id="api-write"></a>

### write

```ts
write: {
  (data: object): {
  to(...file: string[]): Promise<Promise<void>>;
};
  (file: string, data: object): Promise<Promise<void>>;
};
```

#### Call Signature

```ts
(data: object): {
  to(...file: string[]): Promise<Promise<void>>;
};
```

##### Parameters

###### data

`object`

##### Returns

```ts
{
  to(...file: string[]): Promise<Promise<void>>;
}
```

###### to()

```ts
to(...file: string[]): Promise<Promise<void>>;
```

###### Parameters

###### file

...`string`[]

###### Returns

`Promise`\<`Promise`\<`void`\>\>

#### Call Signature

```ts
(file: string, data: object): Promise<Promise<void>>;
```

##### Parameters

###### file

`string`

###### data

`object`

##### Returns

`Promise`\<`Promise`\<`void`\>\>

#### See

https://cap.cloud.sap/docs/node.js/cds-utils#async-write-data-to-file

<a id="api-decodeuri"></a>

### decodeURI()

```ts
decodeURI(input: string): string;
```

#### Parameters

##### input

`string`

#### Returns

`string`

#### See

https://cap.cloud.sap/docs/node.js/cds-utils#decodeuri

<a id="api-decodeuricomponent"></a>

### decodeURIComponent()

```ts
decodeURIComponent(input: string): string;
```

#### Parameters

##### input

`string`

#### Returns

`string`

#### See

https://cap.cloud.sap/docs/node.js/cds-utils#decodeuricomponent

<a id="api-exists"></a>

### exists()

```ts
exists(file: string): boolean;
```

#### Parameters

##### file

`string`

#### Returns

`boolean`

#### See

https://cap.cloud.sap/docs/node.js/cds-utils#exists-file

<a id="api-isdir"></a>

### isdir()

```ts
isdir(file: string): string;
```

#### Parameters

##### file

`string`

#### Returns

`string`

#### See

https://cap.cloud.sap/docs/node.js/cds-utils#isdir-file

<a id="api-isfile"></a>

### isfile()

```ts
isfile(file: string): string;
```

#### Parameters

##### file

`string`

#### Returns

`string`

#### See

https://cap.cloud.sap/docs/node.js/cds-utils#isdir-file

<a id="api-local"></a>

### local()

```ts
local(filename: string): string;
```

#### Parameters

##### filename

`string`

#### Returns

`string`

#### See

https://cap.cloud.sap/docs/node.js/cds-utils#local-filename

<a id="api-ms4"></a>

### ms4()

```ts
ms4(ts: string | number, unit?: TimeUnit): number;
```

Converts a time span with a unit into milliseconds.

#### Parameters

##### ts

`string` \| `number`

##### unit?

[`TimeUnit`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.TimeUnit.md)

#### Returns

`number`

#### Example

```js
ms4(5,'s') //> 5000
ms4('5s') //> 5000
```

<a id="api-read"></a>

### read()

```ts
read(file: string): Promise<object | Buffer<ArrayBufferLike>>;
```

#### Parameters

##### file

`string`

#### Returns

`Promise`\<`object` \| `Buffer`\<`ArrayBufferLike`\>\>

#### See

https://cap.cloud.sap/docs/node.js/cds-utils#async-read-file

<a id="api-uuid"></a>

### uuid()

```ts
uuid(): string;
```

Generates a new v4 UUID

#### Returns

`string`

#### See

https://cap.cloud.sap/docs/node.js/cds-facade#cds-utils
