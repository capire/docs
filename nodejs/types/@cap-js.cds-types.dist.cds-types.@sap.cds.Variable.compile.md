[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / compile

# Variable: compile

```ts
const compile: {
  (model: 
  | string
  | CSN): {
  for: {
     odata(o?: _options): CSN;
     sql(o?: _options): CSN;
  };
  to: {
     inferred: {
        csn(o?: _options): CSN;
     };
     parsed: {
        csn(o?: _options): CSN;
     };
     xtended: {
        csn(o?: _options): CSN;
     };
     cdl(o?: _options): 
        | string
        | Iterable<[string, {
        file: filename;
     }], any, any>;
     csn(o?: _options): CSN;
     edm(o?: 
        | _options
        | _odata_options): 
        | string
       | EDM;
     edmx(o?: 
        | _options
        | _odata_options): 
        | string
        | Iterable<[string, {
        file: filename;
     }], any, any>;
     hdbcds(o?: _options): 
        | string
        | Iterable<[string, {
        file: filename;
     }], any, any>;
     hdbtable(o?: _options): 
        | string
        | Iterable<[string, {
        file: filename;
     }], any, any>;
     json(o?: _options): string;
     sql(o?: _options): string[];
     yaml(o?: _options): string;
     yml(o?: _options): string;
  };
};
  (files: string[]): {
  for: {
     odata(o?: _options): Promise<CSN>;
     sql(o?: _options): Promise<CSN>;
  };
  to: {
     inferred: {
        csn(o?: _options): Promise<CSN>;
     };
     parsed: {
        csn(o?: _options): Promise<CSN>;
     };
     xtended: {
        csn(o?: _options): Promise<CSN>;
     };
     cdl(o?: _options): Promise<
        | string
        | Iterable<[string, {
        file: filename;
     }], any, any>>;
     csn(o?: _options): Promise<CSN>;
     edm(o?: 
        | _options
        | _odata_options): Promise<
        | string
       | EDM>;
     edmx(o?: 
        | _options
        | _odata_options): Promise<
        | string
        | Iterable<[string, {
        file: filename;
     }], any, any>>;
     hdbcds(o?: _options): Promise<
        | string
        | Iterable<[string, {
        file: filename;
     }], any, any>>;
     hdbtable(o?: _options): Promise<
        | string
        | Iterable<[string, {
        file: filename;
     }], any, any>>;
     json(o?: _options): Promise<string>;
     sql(o?: _options): Promise<string[]>;
     yaml(o?: _options): Promise<string>;
     yml(o?: _options): Promise<string>;
  };
};
  for: {
     nodejs(model: CSN, o?: _options): LinkedCSN;
     odata(model: CSN, o?: _options): CSN;
     sql(model: CSN, o?: _options): CSN;
  };
  to: {
     inferred: {
        csn(files: string[], o?: _options): Promise<CSN>;
        csn(model: string, o?: _options): CSN;
     };
     parsed: {
        csn(files: string[], o?: _options): Promise<CSN>;
        csn(model: string, o?: _options): CSN;
     };
     xtended: {
        csn(files: string[], o?: _options): Promise<CSN>;
        csn(model: string, o?: _options): CSN;
     };
     cdl(model: CSN, o?: _options): 
        | string
        | Iterable<[string, {
        file: filename;
     }], any, any>;
     csn(files: string[], o?: _options): Promise<CSN>;
     csn(model: string, o?: _options): CSN;
     edm(model: CSN, o?: 
        | _options
        | _odata_options): 
        | string
       | EDM;
     edmx(model: CSN, o?: 
        | _options
        | _odata_options): 
        | string
        | Iterable<[string, {
        file: filename;
     }], any, any>;
     hdbcds(model: CSN, o?: _options): 
        | string
        | Iterable<[string, {
        file: filename;
     }], any, any>;
     hdbtable(model: CSN, o?: _options): 
        | string
        | Iterable<[string, {
        file: filename;
     }], any, any>;
     json(model: CSN, o?: _options): string;
     sql(model: CSN, o?: _options): string[];
     yaml(model: CSN, o?: _options): string;
     yml(model: CSN, o?: _options): string;
  };
  cdl(model: string, o?: _options): CSN;
};
```

Provides a set of methods to parse a given model, query or expression.
You can also use `cds.compile(csn).to('<output>')` as a fluent variant.

## Type Declaration

## Call Signature

```ts
(model: 
  | string
  | CSN): {
  for: {
     odata(o?: _options): CSN;
     sql(o?: _options): CSN;
  };
  to: {
     inferred: {
        csn(o?: _options): CSN;
     };
     parsed: {
        csn(o?: _options): CSN;
     };
     xtended: {
        csn(o?: _options): CSN;
     };
     cdl(o?: _options): 
        | string
        | Iterable<[string, {
        file: filename;
     }], any, any>;
     csn(o?: _options): CSN;
     edm(o?: 
        | _options
        | _odata_options): 
        | string
       | EDM;
     edmx(o?: 
        | _options
        | _odata_options): 
        | string
        | Iterable<[string, {
        file: filename;
     }], any, any>;
     hdbcds(o?: _options): 
        | string
        | Iterable<[string, {
        file: filename;
     }], any, any>;
     hdbtable(o?: _options): 
        | string
        | Iterable<[string, {
        file: filename;
     }], any, any>;
     json(o?: _options): string;
     sql(o?: _options): string[];
     yaml(o?: _options): string;
     yml(o?: _options): string;
  };
};
```

Fluent API variant

### Parameters

#### model

  \| `string`
  \| [`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

### Returns

```ts
{
  for: {
     odata(o?: _options): CSN;
     sql(o?: _options): CSN;
  };
  to: {
     inferred: {
        csn(o?: _options): CSN;
     };
     parsed: {
        csn(o?: _options): CSN;
     };
     xtended: {
        csn(o?: _options): CSN;
     };
     cdl(o?: _options): 
        | string
        | Iterable<[string, {
        file: filename;
     }], any, any>;
     csn(o?: _options): CSN;
     edm(o?: 
        | _options
        | _odata_options): 
        | string
       | EDM;
     edmx(o?: 
        | _options
        | _odata_options): 
        | string
        | Iterable<[string, {
        file: filename;
     }], any, any>;
     hdbcds(o?: _options): 
        | string
        | Iterable<[string, {
        file: filename;
     }], any, any>;
     hdbtable(o?: _options): 
        | string
        | Iterable<[string, {
        file: filename;
     }], any, any>;
     json(o?: _options): string;
     sql(o?: _options): string[];
     yaml(o?: _options): string;
     yml(o?: _options): string;
  };
}
```

#### for

```ts
for: {
  odata(o?: _options): CSN;
  sql(o?: _options): CSN;
};
```

##### for.odata()

```ts
odata(o?: _options): CSN;
```

###### Parameters

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

##### for.sql()

```ts
sql(o?: _options): CSN;
```

###### Parameters

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

#### to

```ts
to: {
  inferred: {
     csn(o?: _options): CSN;
  };
  parsed: {
     csn(o?: _options): CSN;
  };
  xtended: {
     csn(o?: _options): CSN;
  };
  cdl(o?: _options): 
     | string
     | Iterable<[string, {
     file: filename;
  }], any, any>;
  csn(o?: _options): CSN;
  edm(o?: 
     | _options
     | _odata_options): 
     | string
    | EDM;
  edmx(o?: 
     | _options
     | _odata_options): 
     | string
     | Iterable<[string, {
     file: filename;
  }], any, any>;
  hdbcds(o?: _options): 
     | string
     | Iterable<[string, {
     file: filename;
  }], any, any>;
  hdbtable(o?: _options): 
     | string
     | Iterable<[string, {
     file: filename;
  }], any, any>;
  json(o?: _options): string;
  sql(o?: _options): string[];
  yaml(o?: _options): string;
  yml(o?: _options): string;
};
```

##### to.inferred

```ts
inferred: {
  csn(o?: _options): CSN;
};
```

##### to.inferred.csn()

```ts
csn(o?: _options): CSN;
```

###### Parameters

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

##### to.parsed

```ts
parsed: {
  csn(o?: _options): CSN;
};
```

##### to.parsed.csn()

```ts
csn(o?: _options): CSN;
```

###### Parameters

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

##### to.xtended

```ts
xtended: {
  csn(o?: _options): CSN;
};
```

##### to.xtended.csn()

```ts
csn(o?: _options): CSN;
```

###### Parameters

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

##### to.cdl()

```ts
cdl(o?: _options): 
  | string
  | Iterable<[string, {
  file: filename;
}], any, any>;
```

###### Parameters

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

  \| `string`
  \| `Iterable`\<\[`string`, \{
  `file`: [`filename`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.filename.md);
\}\], `any`, `any`\>

##### to.csn()

```ts
csn(o?: _options): CSN;
```

###### Parameters

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

##### to.edm()

```ts
edm(o?: 
  | _options
  | _odata_options): 
  | string
  | EDM;
```

###### Parameters

###### o?

  \| [`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)
  \| [`_odata_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._odata_options.md)

###### Returns

  \| `string`
  \| [`EDM`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.EDM.md)

##### to.edmx()

```ts
edmx(o?: 
  | _options
  | _odata_options): 
  | string
  | Iterable<[string, {
  file: filename;
}], any, any>;
```

###### Parameters

###### o?

  \| [`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)
  \| [`_odata_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._odata_options.md)

###### Returns

  \| `string`
  \| `Iterable`\<\[`string`, \{
  `file`: [`filename`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.filename.md);
\}\], `any`, `any`\>

##### to.hdbcds()

```ts
hdbcds(o?: _options): 
  | string
  | Iterable<[string, {
  file: filename;
}], any, any>;
```

###### Parameters

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

  \| `string`
  \| `Iterable`\<\[`string`, \{
  `file`: [`filename`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.filename.md);
\}\], `any`, `any`\>

##### to.hdbtable()

```ts
hdbtable(o?: _options): 
  | string
  | Iterable<[string, {
  file: filename;
}], any, any>;
```

###### Parameters

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

  \| `string`
  \| `Iterable`\<\[`string`, \{
  `file`: [`filename`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.filename.md);
\}\], `any`, `any`\>

##### to.json()

```ts
json(o?: _options): string;
```

###### Parameters

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

`string`

##### to.sql()

```ts
sql(o?: _options): string[];
```

###### Parameters

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

`string`[]

##### to.yaml()

```ts
yaml(o?: _options): string;
```

###### Parameters

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

`string`

##### to.yml()

```ts
yml(o?: _options): string;
```

###### Parameters

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

`string`

## Call Signature

```ts
(files: string[]): {
  for: {
     odata(o?: _options): Promise<CSN>;
     sql(o?: _options): Promise<CSN>;
  };
  to: {
     inferred: {
        csn(o?: _options): Promise<CSN>;
     };
     parsed: {
        csn(o?: _options): Promise<CSN>;
     };
     xtended: {
        csn(o?: _options): Promise<CSN>;
     };
     cdl(o?: _options): Promise<
        | string
        | Iterable<[string, {
        file: filename;
     }], any, any>>;
     csn(o?: _options): Promise<CSN>;
     edm(o?: 
        | _options
        | _odata_options): Promise<
        | string
       | EDM>;
     edmx(o?: 
        | _options
        | _odata_options): Promise<
        | string
        | Iterable<[string, {
        file: filename;
     }], any, any>>;
     hdbcds(o?: _options): Promise<
        | string
        | Iterable<[string, {
        file: filename;
     }], any, any>>;
     hdbtable(o?: _options): Promise<
        | string
        | Iterable<[string, {
        file: filename;
     }], any, any>>;
     json(o?: _options): Promise<string>;
     sql(o?: _options): Promise<string[]>;
     yaml(o?: _options): Promise<string>;
     yml(o?: _options): Promise<string>;
  };
};
```

Async fluent variant reading from files

### Parameters

#### files

`string`[]

### Returns

```ts
{
  for: {
     odata(o?: _options): Promise<CSN>;
     sql(o?: _options): Promise<CSN>;
  };
  to: {
     inferred: {
        csn(o?: _options): Promise<CSN>;
     };
     parsed: {
        csn(o?: _options): Promise<CSN>;
     };
     xtended: {
        csn(o?: _options): Promise<CSN>;
     };
     cdl(o?: _options): Promise<
        | string
        | Iterable<[string, {
        file: filename;
     }], any, any>>;
     csn(o?: _options): Promise<CSN>;
     edm(o?: 
        | _options
        | _odata_options): Promise<
        | string
       | EDM>;
     edmx(o?: 
        | _options
        | _odata_options): Promise<
        | string
        | Iterable<[string, {
        file: filename;
     }], any, any>>;
     hdbcds(o?: _options): Promise<
        | string
        | Iterable<[string, {
        file: filename;
     }], any, any>>;
     hdbtable(o?: _options): Promise<
        | string
        | Iterable<[string, {
        file: filename;
     }], any, any>>;
     json(o?: _options): Promise<string>;
     sql(o?: _options): Promise<string[]>;
     yaml(o?: _options): Promise<string>;
     yml(o?: _options): Promise<string>;
  };
}
```

#### for

```ts
for: {
  odata(o?: _options): Promise<CSN>;
  sql(o?: _options): Promise<CSN>;
};
```

##### for.odata()

```ts
odata(o?: _options): Promise<CSN>;
```

###### Parameters

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

`Promise`\<[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)\>

##### for.sql()

```ts
sql(o?: _options): Promise<CSN>;
```

###### Parameters

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

`Promise`\<[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)\>

#### to

```ts
to: {
  inferred: {
     csn(o?: _options): Promise<CSN>;
  };
  parsed: {
     csn(o?: _options): Promise<CSN>;
  };
  xtended: {
     csn(o?: _options): Promise<CSN>;
  };
  cdl(o?: _options): Promise<
     | string
     | Iterable<[string, {
     file: filename;
  }], any, any>>;
  csn(o?: _options): Promise<CSN>;
  edm(o?: 
     | _options
     | _odata_options): Promise<
     | string
    | EDM>;
  edmx(o?: 
     | _options
     | _odata_options): Promise<
     | string
     | Iterable<[string, {
     file: filename;
  }], any, any>>;
  hdbcds(o?: _options): Promise<
     | string
     | Iterable<[string, {
     file: filename;
  }], any, any>>;
  hdbtable(o?: _options): Promise<
     | string
     | Iterable<[string, {
     file: filename;
  }], any, any>>;
  json(o?: _options): Promise<string>;
  sql(o?: _options): Promise<string[]>;
  yaml(o?: _options): Promise<string>;
  yml(o?: _options): Promise<string>;
};
```

##### to.inferred

```ts
inferred: {
  csn(o?: _options): Promise<CSN>;
};
```

##### to.inferred.csn()

```ts
csn(o?: _options): Promise<CSN>;
```

###### Parameters

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

`Promise`\<[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)\>

##### to.parsed

```ts
parsed: {
  csn(o?: _options): Promise<CSN>;
};
```

##### to.parsed.csn()

```ts
csn(o?: _options): Promise<CSN>;
```

###### Parameters

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

`Promise`\<[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)\>

##### to.xtended

```ts
xtended: {
  csn(o?: _options): Promise<CSN>;
};
```

##### to.xtended.csn()

```ts
csn(o?: _options): Promise<CSN>;
```

###### Parameters

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

`Promise`\<[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)\>

##### to.cdl()

```ts
cdl(o?: _options): Promise<
  | string
  | Iterable<[string, {
  file: filename;
}], any, any>>;
```

###### Parameters

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

`Promise`\<
  \| `string`
  \| `Iterable`\<\[`string`, \{
  `file`: [`filename`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.filename.md);
\}\], `any`, `any`\>\>

##### to.csn()

```ts
csn(o?: _options): Promise<CSN>;
```

###### Parameters

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

`Promise`\<[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)\>

##### to.edm()

```ts
edm(o?: 
  | _options
  | _odata_options): Promise<
  | string
| EDM>;
```

###### Parameters

###### o?

  \| [`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)
  \| [`_odata_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._odata_options.md)

###### Returns

`Promise`\<
  \| `string`
  \| [`EDM`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.EDM.md)\>

##### to.edmx()

```ts
edmx(o?: 
  | _options
  | _odata_options): Promise<
  | string
  | Iterable<[string, {
  file: filename;
}], any, any>>;
```

###### Parameters

###### o?

  \| [`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)
  \| [`_odata_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._odata_options.md)

###### Returns

`Promise`\<
  \| `string`
  \| `Iterable`\<\[`string`, \{
  `file`: [`filename`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.filename.md);
\}\], `any`, `any`\>\>

##### to.hdbcds()

```ts
hdbcds(o?: _options): Promise<
  | string
  | Iterable<[string, {
  file: filename;
}], any, any>>;
```

###### Parameters

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

`Promise`\<
  \| `string`
  \| `Iterable`\<\[`string`, \{
  `file`: [`filename`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.filename.md);
\}\], `any`, `any`\>\>

##### to.hdbtable()

```ts
hdbtable(o?: _options): Promise<
  | string
  | Iterable<[string, {
  file: filename;
}], any, any>>;
```

###### Parameters

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

`Promise`\<
  \| `string`
  \| `Iterable`\<\[`string`, \{
  `file`: [`filename`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.filename.md);
\}\], `any`, `any`\>\>

##### to.json()

```ts
json(o?: _options): Promise<string>;
```

###### Parameters

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

`Promise`\<`string`\>

##### to.sql()

```ts
sql(o?: _options): Promise<string[]>;
```

###### Parameters

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

`Promise`\<`string`[]\>

##### to.yaml()

```ts
yaml(o?: _options): Promise<string>;
```

###### Parameters

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

`Promise`\<`string`\>

##### to.yml()

```ts
yml(o?: _options): Promise<string>;
```

###### Parameters

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

`Promise`\<`string`\>

<a id="api-for"></a>

### for

```ts
for: {
  nodejs(model: CSN, o?: _options): LinkedCSN;
  odata(model: CSN, o?: _options): CSN;
  sql(model: CSN, o?: _options): CSN;
};
```

#### for.nodejs()

```ts
nodejs(model: CSN, o?: _options): LinkedCSN;
```

##### Parameters

###### model

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

##### Returns

`LinkedCSN`

#### for.odata()

```ts
odata(model: CSN, o?: _options): CSN;
```

##### Parameters

###### model

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

##### Returns

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

#### for.sql()

```ts
sql(model: CSN, o?: _options): CSN;
```

##### Parameters

###### model

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

##### Returns

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

<a id="api-to"></a>

### to

```ts
to: {
  inferred: {
     csn(files: string[], o?: _options): Promise<CSN>;
     csn(model: string, o?: _options): CSN;
  };
  parsed: {
     csn(files: string[], o?: _options): Promise<CSN>;
     csn(model: string, o?: _options): CSN;
  };
  xtended: {
     csn(files: string[], o?: _options): Promise<CSN>;
     csn(model: string, o?: _options): CSN;
  };
  cdl(model: CSN, o?: _options): 
     | string
     | Iterable<[string, {
     file: filename;
  }], any, any>;
  csn(files: string[], o?: _options): Promise<CSN>;
  csn(model: string, o?: _options): CSN;
  edm(model: CSN, o?: 
     | _options
     | _odata_options): 
     | string
    | EDM;
  edmx(model: CSN, o?: 
     | _options
     | _odata_options): 
     | string
     | Iterable<[string, {
     file: filename;
  }], any, any>;
  hdbcds(model: CSN, o?: _options): 
     | string
     | Iterable<[string, {
     file: filename;
  }], any, any>;
  hdbtable(model: CSN, o?: _options): 
     | string
     | Iterable<[string, {
     file: filename;
  }], any, any>;
  json(model: CSN, o?: _options): string;
  sql(model: CSN, o?: _options): string[];
  yaml(model: CSN, o?: _options): string;
  yml(model: CSN, o?: _options): string;
};
```

#### to.inferred

```ts
inferred: {
  csn(files: string[], o?: _options): Promise<CSN>;
  csn(model: string, o?: _options): CSN;
};
```

#### to.inferred.csn()

##### Call Signature

```ts
csn(files: string[], o?: _options): Promise<CSN>;
```

###### Parameters

###### files

`string`[]

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

`Promise`\<[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)\>

##### Call Signature

```ts
csn(model: string, o?: _options): CSN;
```

###### Parameters

###### model

`string`

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

#### to.parsed

```ts
parsed: {
  csn(files: string[], o?: _options): Promise<CSN>;
  csn(model: string, o?: _options): CSN;
};
```

#### to.parsed.csn()

##### Call Signature

```ts
csn(files: string[], o?: _options): Promise<CSN>;
```

###### Parameters

###### files

`string`[]

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

`Promise`\<[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)\>

##### Call Signature

```ts
csn(model: string, o?: _options): CSN;
```

###### Parameters

###### model

`string`

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

#### to.xtended

```ts
xtended: {
  csn(files: string[], o?: _options): Promise<CSN>;
  csn(model: string, o?: _options): CSN;
};
```

#### to.xtended.csn()

##### Call Signature

```ts
csn(files: string[], o?: _options): Promise<CSN>;
```

###### Parameters

###### files

`string`[]

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

`Promise`\<[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)\>

##### Call Signature

```ts
csn(model: string, o?: _options): CSN;
```

###### Parameters

###### model

`string`

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

#### to.cdl()

```ts
cdl(model: CSN, o?: _options): 
  | string
  | Iterable<[string, {
  file: filename;
}], any, any>;
```

##### Parameters

###### model

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

##### Returns

  \| `string`
  \| `Iterable`\<\[`string`, \{
  `file`: [`filename`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.filename.md);
\}\], `any`, `any`\>

#### to.csn()

##### Call Signature

```ts
csn(files: string[], o?: _options): Promise<CSN>;
```

###### Parameters

###### files

`string`[]

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

`Promise`\<[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)\>

##### Call Signature

```ts
csn(model: string, o?: _options): CSN;
```

###### Parameters

###### model

`string`

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

###### Returns

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

#### to.edm()

```ts
edm(model: CSN, o?: 
  | _options
  | _odata_options): 
  | string
  | EDM;
```

##### Parameters

###### model

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

###### o?

  \| [`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)
  \| [`_odata_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._odata_options.md)

##### Returns

  \| `string`
  \| [`EDM`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.EDM.md)

#### to.edmx()

```ts
edmx(model: CSN, o?: 
  | _options
  | _odata_options): 
  | string
  | Iterable<[string, {
  file: filename;
}], any, any>;
```

##### Parameters

###### model

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

###### o?

  \| [`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)
  \| [`_odata_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._odata_options.md)

##### Returns

  \| `string`
  \| `Iterable`\<\[`string`, \{
  `file`: [`filename`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.filename.md);
\}\], `any`, `any`\>

#### to.hdbcds()

```ts
hdbcds(model: CSN, o?: _options): 
  | string
  | Iterable<[string, {
  file: filename;
}], any, any>;
```

##### Parameters

###### model

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

##### Returns

  \| `string`
  \| `Iterable`\<\[`string`, \{
  `file`: [`filename`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.filename.md);
\}\], `any`, `any`\>

#### to.hdbtable()

```ts
hdbtable(model: CSN, o?: _options): 
  | string
  | Iterable<[string, {
  file: filename;
}], any, any>;
```

##### Parameters

###### model

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

##### Returns

  \| `string`
  \| `Iterable`\<\[`string`, \{
  `file`: [`filename`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias.filename.md);
\}\], `any`, `any`\>

#### to.json()

```ts
json(model: CSN, o?: _options): string;
```

##### Parameters

###### model

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

##### Returns

`string`

#### to.sql()

```ts
sql(model: CSN, o?: _options): string[];
```

##### Parameters

###### model

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

##### Returns

`string`[]

#### to.yaml()

```ts
yaml(model: CSN, o?: _options): string;
```

##### Parameters

###### model

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

##### Returns

`string`

#### to.yml()

```ts
yml(model: CSN, o?: _options): string;
```

##### Parameters

###### model

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)

###### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

##### Returns

`string`

<a id="api-cdl"></a>

### cdl()

```ts
cdl(model: string, o?: _options): CSN;
```

Shortcut for `cds.compile.to.csn()`

#### Parameters

##### model

`string`

##### o?

[`_options`](@cap-js.cds-types.dist.cds-types.@sap.cds.TypeAlias._options.md)

#### Returns

[`CSN`](@cap-js.cds-types.dist.cds-types.@sap.cds.csn.Interface.CSN.md)
