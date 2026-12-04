[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@sap/cds-dk/lib/build/plugins/plugin](@sap.cds-dk.lib.build.plugins.plugin.md) / export=

# Class: export=

## Properties

<a id="api-_context"></a>

### \_context

```ts
_context: 
  | Context
  | undefined;
```

***

<a id="api-_task"></a>

### \_task

```ts
_task: Task | undefined;
```

***

<a id="api-taskdefaults"></a>

### taskDefaults

```ts
taskDefaults: TaskDefaults;
```

## Accessors

<a id="api-context"></a>

### context

#### Get Signature

```ts
get context(): Context;
```

Returns the build context

##### Returns

[`Context`](@sap.cds-dk.lib.build.plugins.plugin.TypeAlias.Context.md)

***

<a id="api-files"></a>

### files

#### Get Signature

```ts
get files(): string[];
```

Returns the list of files and folders written by this build plugin.

##### Returns

`string`[]

***

<a id="api-messages"></a>

### messages

#### Get Signature

```ts
get messages(): any[];
```

Returns a list of build and compiler messages created by this build plugin.
Supported message severities are 'Info', 'Warning', and 'Error'.

##### Returns

`any`[]

***

<a id="api-requires"></a>

### requires

#### Get Signature

```ts
get requires(): never[];
```

##### Returns

`never`[]

***

<a id="api-task"></a>

### task

#### Get Signature

```ts
get task(): Task;
```

Returns the build task executed by this build plugin.

##### Returns

[`Task`](@sap.cds-dk.lib.build.TypeAlias.Task.md)

## Methods

<a id="api-_getbuildoption"></a>

### \_getBuildOption()

```ts
_getBuildOption(qualifiedName: any): any;
```

#### Parameters

##### qualifiedName

`any`

#### Returns

`any`

***

<a id="api-_hasbuildoption"></a>

### \_hasBuildOption()

```ts
_hasBuildOption(qualifiedName: any, value: any): any;
```

Determines whether the given build option value has been set for this build task.
If the value is omitted, the existence of the given property name is checked.

#### Parameters

##### qualifiedName

`any`

##### value

`any`

#### Returns

`any`

***

<a id="api-basemodel"></a>

### baseModel()

```ts
baseModel(): Promise<
  | CSN
| null>;
```

Returns a compiled base model CSN according to the model paths defined by this build task.
The base model does not include any model enhancements defined by feature toggles.

#### Returns

`Promise`\<
  \| [`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)
  \| `null`\>

the compiled base model CSN

***

<a id="api-build"></a>

### build()

```ts
abstract build(): Promise<void>;
```

Called by the framework to create the artifacts of this build plugin.

#### Returns

`Promise`\<`void`\>

***

<a id="api-clean"></a>

### clean()

```ts
clean(): Promise<void>;
```

Called by the framework immediately before 'build' to delete any output created by this build plugin.
Note: The common generation target folder is cleaned by default if the build is
executed in staging mode, e.g. build.target: "gen".

#### Returns

`Promise`\<`void`\>

***

<a id="api-copy"></a>

### copy()

```ts
copy(src: string): FileWriter;
```

Asynchronously copies a single file or the entire directory structure from 'src' to 'dest', including subdirectories and files.

Note: The file names are stored in the list of files written by this build plugin.

#### Parameters

##### src

`string`

The absolute or relative source path of the file or directory to copy.
Relative paths will be resolved to this task's source path.

#### Returns

[`FileWriter`](@sap.cds-dk.lib.build.plugins.plugin.Interface.FileWriter.md)

***

<a id="api-init"></a>

### init()

```ts
init(): void;
```

Called by the framework immediately after this instance has been created.
The instance has already been fully initialized.

#### Returns

`void`

***

<a id="api-model"></a>

### model()

```ts
model(): Promise<
  | CSN
| null>;
```

Returns a compiled CSN model according to the model paths defined by this build task.
The model includes model enhancements defined by feature toggles, if any.

#### Returns

`Promise`\<
  \| [`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)
  \| `null`\>

the compiled CSN model

***

<a id="api-options"></a>

### options()

```ts
options(): {
  messages: any[];
};
```

#### Returns

```ts
{
  messages: any[];
}
```

##### messages

```ts
messages: any[];
```

***

<a id="api-pushfile"></a>

### pushFile()

```ts
pushFile(filePath: string): void;
```

Adds the given fully qualified file path to the list of files that are written by this build task.

#### Parameters

##### filePath

`string`

fully qualified file path

#### Returns

`void`

***

<a id="api-pushmessage"></a>

### pushMessage()

```ts
pushMessage(message: string, severity: any): void;
```

Adds the given user message and severity to the list of messages issued by this build task.

User messages will be logged after CDS build has been finished based on the log-level that has been set.
By default messages with severity \<em\>warning\</em\> and \<em\>error\</em\> will be logged.

#### Parameters

##### message

`string`

the message text

##### severity

`any`

the severity of the message

#### Returns

`void`

***

<a id="api-write"></a>

### write()

```ts
write(data: object | Buffer<ArrayBufferLike>): FileWriter;
```

Asynchronously write the given content to a given file path.
If the file exists the content is replaced. If the file does not exist, a new file will be created.
The file name is stored in the list of files written by this build plugin.

#### Parameters

##### data

`object` \| `Buffer`\<`ArrayBufferLike`\>

If data is of type object the JSON-stringified version is written.

#### Returns

[`FileWriter`](@sap.cds-dk.lib.build.plugins.plugin.Interface.FileWriter.md)
