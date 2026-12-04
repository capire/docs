[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / service

# Type Alias: service

```ts
type service = {
  providers: Service[];
  impl(impl: ServiceImpl): ServiceImpl;
};
```

Shortcut to base class for all service definitions from linked models.
Plus accessors to impl functions and constructed providers.

## Properties

<a id="api-providers"></a>

### providers

```ts
providers: Service[];
```

Array of all services constructed.

## Methods

<a id="api-impl"></a>

### impl()

```ts
impl(impl: ServiceImpl): ServiceImpl;
```

Dummy wrapper for service implementation functions.
Use that in modules to get IntelliSense.

#### Parameters

##### impl

[`ServiceImpl`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.ServiceImpl.md)

#### Returns

[`ServiceImpl`](@cap-js.cds-types.dist.cds-types.@sap.cds.Interface.ServiceImpl.md)
