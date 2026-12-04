[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / [env](@cap-js.cds-types.dist.cds-types.@sap.cds.Namespace.env.md) / Requires

# Type Alias: Requires

```ts
type Requires = {
[key: string]: any;
  auth: {
   [key: string]: any;
     binding?: Binding;
     credentials?: Credentials;
     impl: string;
     kind: "dummy" | "mocked" | "basic" | "xsuaa" | "ias" | string;
     tenants?: {
      [key: string]: {
        features?: string[];
      };
     };
     users?: MockUsers;
  };
  "cds.xt.DeploymentService"?: {
   [key: string]: any;
     kind?: string;
     model: string;
  };
  "cds.xt.ExtensibilityService"?: {
   [key: string]: any;
     kind?: string;
     model: string;
  };
  "cds.xt.ModelProviderService"?: {
   [key: string]: any;
     kind?: string;
     model: string;
     root: string;
  };
  "cds.xt.SaasProvisioningService"?: {
   [key: string]: any;
     alwaysUpgradeModel?: boolean;
     kind: string;
     model: string;
  };
  "cds.xt.SmsProvisioningService"?: {
   [key: string]: any;
     kind: string;
     model: string;
  };
  db: {
   [key: string]: any;
     binding?: Binding;
     kind: "hana" | "sqlite" | "sql" | string;
  };
  extensibility?:   | boolean
     | {
   [key: string]: any;
     model: string[];
     tenantCheckInterval: number;
   };
  messaging?: {
   [key: string]: any;
     format: "cloudevents" | string;
     kind:   | "file-based-messaging"
        | "redis-messaging"
        | "local-messaging"
        | "enterprise-messaging"
        | "enterprise-messaging-shared"
        | string;
  };
  multitenancy?:   | boolean
     | {
     jobs: {
      [key: string]: any;
        clusterSize: number;
        t0: string;
        workerSize: number;
     };
     kind: string;
   };
  toggles?: boolean;
};
```

## Indexable

```ts
[key: string]: any
```

## Properties

<a id="api-auth"></a>

### auth

```ts
auth: {
[key: string]: any;
  binding?: Binding;
  credentials?: Credentials;
  impl: string;
  kind: "dummy" | "mocked" | "basic" | "xsuaa" | "ias" | string;
  tenants?: {
   [key: string]: {
     features?: string[];
   };
  };
  users?: MockUsers;
};
```

#### Index Signature

```ts
[key: string]: any
```

#### binding?

```ts
binding?: Binding;
```

#### credentials?

```ts
credentials?: Credentials;
```

#### impl

```ts
impl: string;
```

#### kind

```ts
kind: "dummy" | "mocked" | "basic" | "xsuaa" | "ias" | string;
```

#### tenants?

```ts
tenants?: {
[key: string]: {
  features?: string[];
};
};
```

##### Index Signature

```ts
[key: string]: {
  features?: string[];
}
```

#### users?

```ts
users?: MockUsers;
```

***

<a id="api-cdsxtdeploymentservice"></a>

### cds.xt.DeploymentService?

```ts
"cds.xt.DeploymentService"?: {
[key: string]: any;
  kind?: string;
  model: string;
};
```

#### Index Signature

```ts
[key: string]: any
```

#### kind?

```ts
kind?: string;
```

#### model

```ts
model: string;
```

***

<a id="api-cdsxtextensibilityservice"></a>

### cds.xt.ExtensibilityService?

```ts
"cds.xt.ExtensibilityService"?: {
[key: string]: any;
  kind?: string;
  model: string;
};
```

#### Index Signature

```ts
[key: string]: any
```

#### kind?

```ts
kind?: string;
```

#### model

```ts
model: string;
```

***

<a id="api-cdsxtmodelproviderservice"></a>

### cds.xt.ModelProviderService?

```ts
"cds.xt.ModelProviderService"?: {
[key: string]: any;
  kind?: string;
  model: string;
  root: string;
};
```

#### Index Signature

```ts
[key: string]: any
```

#### kind?

```ts
kind?: string;
```

#### model

```ts
model: string;
```

#### root

```ts
root: string;
```

***

<a id="api-cdsxtsaasprovisioningservice"></a>

### cds.xt.SaasProvisioningService?

```ts
"cds.xt.SaasProvisioningService"?: {
[key: string]: any;
  alwaysUpgradeModel?: boolean;
  kind: string;
  model: string;
};
```

#### Index Signature

```ts
[key: string]: any
```

#### alwaysUpgradeModel?

```ts
alwaysUpgradeModel?: boolean;
```

#### kind

```ts
kind: string;
```

#### model

```ts
model: string;
```

***

<a id="api-cdsxtsmsprovisioningservice"></a>

### cds.xt.SmsProvisioningService?

```ts
"cds.xt.SmsProvisioningService"?: {
[key: string]: any;
  kind: string;
  model: string;
};
```

#### Index Signature

```ts
[key: string]: any
```

#### kind

```ts
kind: string;
```

#### model

```ts
model: string;
```

***

<a id="api-db"></a>

### db

```ts
db: {
[key: string]: any;
  binding?: Binding;
  kind: "hana" | "sqlite" | "sql" | string;
};
```

#### Index Signature

```ts
[key: string]: any
```

#### binding?

```ts
binding?: Binding;
```

#### kind

```ts
kind: "hana" | "sqlite" | "sql" | string;
```

***

<a id="api-extensibility"></a>

### extensibility?

```ts
extensibility?: 
  | boolean
  | {
[key: string]: any;
  model: string[];
  tenantCheckInterval: number;
};
```

***

<a id="api-messaging"></a>

### messaging?

```ts
messaging?: {
[key: string]: any;
  format: "cloudevents" | string;
  kind:   | "file-based-messaging"
     | "redis-messaging"
     | "local-messaging"
     | "enterprise-messaging"
     | "enterprise-messaging-shared"
     | string;
};
```

#### Index Signature

```ts
[key: string]: any
```

#### format

```ts
format: "cloudevents" | string;
```

#### kind

```ts
kind: 
  | "file-based-messaging"
  | "redis-messaging"
  | "local-messaging"
  | "enterprise-messaging"
  | "enterprise-messaging-shared"
  | string;
```

***

<a id="api-multitenancy"></a>

### multitenancy?

```ts
multitenancy?: 
  | boolean
  | {
  jobs: {
   [key: string]: any;
     clusterSize: number;
     t0: string;
     workerSize: number;
  };
  kind: string;
};
```

***

<a id="api-toggles"></a>

### toggles?

```ts
toggles?: boolean;
```
