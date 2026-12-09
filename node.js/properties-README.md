# CAP Node.js Configuration Properties Documentation

This directory contains comprehensive documentation for all CAP Node.js configuration properties.

## Files Created

### 1. `properties.json` (218 entries: 33 headers + 185 properties)
A structured JSON file containing all CAP Node.js configuration properties with:
- Property name (e.g., `cds.server.port`, `cds.requires.db.credentials.host`)
- Type (e.g., `boolean`, `string`, `number`, `object`, `array`)
- Default value
- Description

### 2. `properties.md`
A markdown file that renders the properties as an interactive table using VitePress. Features:
- Searchable and sortable table
- Sticky headers
- Anchored links for each property
- Responsive layout
- Same styling as Java properties documentation

### 3. `properties.data.ts`
A VitePress data loader that:
- Loads properties from `properties.json`
- Formats them for display
- Handles special characters in property names
- Converts markdown to HTML in descriptions

### 4. `properties-schemas.md`
A comprehensive guide documenting the expected structure (schema) for configuration of different service types.

## Property Categories Covered

### Core Configuration
- **cds.server** - Server settings (port, CORS, body parser, shutdown behavior)
- **cds.protocols** - Protocol adapter paths (OData V2/V4, REST, HCQL)
- **cds.runtime** - Runtime behavior (PUT/PATCH handling)
- **cds.features** - Feature flags (live reload, test data, mocking, SQL optimizations)
- **cds.fiori** - Fiori-specific settings (preview, draft handling, routes)
- **cds.log** - Logging configuration (format, levels, masking)
- **cds.folders** - Project structure (db/, srv/, app/)
- **cds.i18n** - Internationalization settings
- **cds.odata** - OData configuration (flavors, batch, context)
- **cds.sql** - SQL settings (naming, dialect)
- **cds.hana** - HANA-specific configuration
- **cds.build** - Build output configuration
- **cds.query** - Query limits
- **cds.remote** - Remote service consumption settings
- **cds.cdsc** - CDS compiler configuration

### Service Configuration (cds.requires)
- **cds.requires.db** - Database configuration
  - Credentials: host, port, user, password, database, schema, certificate, encrypt, ssl
  - Pool: min, max, evictionRunIntervalMillis
  
- **cds.requires.auth** - Authentication configuration
  - Credentials: clientid, clientsecret, url, uaadomain, xsappname, tenantid, etc.
  - Mock users: id, name, password, tenant, roles, features, attributes
  - Mock tenants: name, features
  
- **cds.requires.messaging** - Messaging configuration
  - Credentials: protocol, uri, management, messaging, brokers, etc.
  - SASL: mechanism, username, password
  - Additional: topic, file, deployForProvider
  
- **cds.requires.queue** - Event queue configuration
  - maxAttempts, timeout, chunkSize, parallel
  
- **cds.requires.scheduling** - Job scheduling configuration
  - queued, markerInterval, flushInterval
  
- **cds.requires.destinations** - Destination service configuration
- **cds.requires.connectivity** - Connectivity service configuration
- **cds.requires.<service>** - Generic remote service configuration
  - kind, impl, model, service, credentials, vcap

## Comparison with Java Properties

The Node.js properties documentation follows the same structure as the Java properties documentation:

### Java
- File: `java/developing-applications/properties.json` (2274 lines)
- Renders to: `java/developing-applications/properties.md`
- Uses: `java/developing-applications/properties.data.ts`

### Node.js
- File: `node.js/properties.json` (218 entries)
- Renders to: `node.js/properties.md`
- Uses: `node.js/properties.data.ts`

## Usage

### In package.json:
```json
{
  "cds": {
    "server": {
      "port": 4004
    },
    "requires": {
      "db": {
        "kind": "sqlite",
        "credentials": {
          "url": ":memory:"
        }
      }
    }
  }
}
```

### In .cdsrc.json:
```json
{
  "server": {
    "port": 4004
  },
  "requires": {
    "db": "sql"
  }
}
```

### As environment variables:
```bash
cds_server_port=4004
cds_requires_db_kind=sqlite
```

### In .env files:
```properties
cds.server.port=4004
cds.requires.db.kind=sqlite
```

## See Also

- [cds.env Documentation](./cds-env.md)
- [cds.connect Documentation](./cds-connect.md)
- [Configuration Schemas](./properties-schemas.md)
