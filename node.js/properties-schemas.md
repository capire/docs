# CAP Node.js Configuration Property Schemas

This document describes the expected structure (schemas) for configuration properties of different CAP service types.

## Database Services

### SQLite
```json
{
  "cds": {
    "requires": {
      "db": {
        "kind": "sqlite",
        "impl": "@cap-js/sqlite",
        "credentials": {
          "url": "string"  // e.g., "db.sqlite" or ":memory:"
        },
        "pool": {
          "min": "number",           // minimum pool size, default: 1
          "max": "number",           // maximum pool size, default: 1
          "evictionRunIntervalMillis": "number"  // default: 0
        }
      }
    }
  }
}
```

### SAP HANA
```json
{
  "cds": {
    "requires": {
      "db": {
        "kind": "hana",
        "impl": "@cap-js/hana",
        "credentials": {
          "host": "string",
          "port": "number",
          "user": "string",
          "password": "string",
          "schema": "string",
          "certificate": "string",    // optional SSL certificate
          "encrypt": "boolean"         // optional SSL encryption
        },
        "deploy-format": "string",     // "hdbtable" or "hdbcds"
        "dialect": "string",           // "hana"
        "data": ["string"]             // paths to CSV data files
      }
    }
  }
}
```

### PostgreSQL
```json
{
  "cds": {
    "requires": {
      "db": {
        "kind": "postgres",
        "impl": "@cap-js/postgres",
        "credentials": {
          "host": "string",
          "port": "number",
          "user": "string",
          "password": "string",
          "database": "string",
          "ssl": "boolean | object"
        }
      }
    }
  }
}
```

## Authentication Services

### JWT / XSUAA
```json
{
  "cds": {
    "requires": {
      "auth": {
        "kind": "xsuaa" | "jwt-auth",
        "credentials": {
          "clientid": "string",
          "clientsecret": "string",
          "url": "string",              // OAuth server URL
          "uaadomain": "string",
          "xsappname": "string",
          "tenantid": "string",
          "tenantmode": "string",
          "verificationkey": "string"
        },
        "vcap": {
          "label": "xsuaa"
        }
      }
    }
  }
}
```

### Identity Authentication Service (IAS)
```json
{
  "cds": {
    "requires": {
      "auth": {
        "kind": "ias-auth",
        "credentials": {
          "clientid": "string",
          "clientsecret": "string",
          "url": "string",
          "domain": "string"
        },
        "vcap": {
          "label": "identity"
        }
      }
    }
  }
}
```

### Mocked Authentication (Development)
```json
{
  "cds": {
    "requires": {
      "auth": {
        "kind": "mocked-auth",
        "users": {
          "<username>": {
            "id": "string",
            "name": "string",
            "password": "string",        // optional
            "tenant": "string",
            "roles": ["string"],
            "features": ["string"],
            "attributes": {
              "<key>": ["string"]
            },
            "systemUser": "boolean",
            "privileged": "boolean",
            "internalUser": "boolean"
          }
        },
        "tenants": {
          "<tenantname>": {
            "name": "string",
            "features": ["string"]
          }
        }
      }
    }
  }
}
```

## Messaging Services

### Enterprise Messaging (HTTP)
```json
{
  "cds": {
    "requires": {
      "messaging": {
        "kind": "enterprise-messaging-http",
        "credentials": {
          "protocol": ["httprest"],
          "uri": "string",
          "management": [{
            "uri": "string",
            "oa2": {
              "clientid": "string",
              "clientsecret": "string",
              "tokenendpoint": "string"
            }
          }],
          "messaging": [{
            "broker": {
              "type": "string"
            },
            "oa2": {
              "clientid": "string",
              "clientsecret": "string",
              "tokenendpoint": "string"
            },
            "uri": "string"
          }]
        },
        "vcap": {
          "label": "enterprise-messaging"
        },
        "outboxed": "boolean",
        "deployForProvider": "boolean"
      }
    }
  }
}
```

### Enterprise Messaging (AMQP)
```json
{
  "cds": {
    "requires": {
      "messaging": {
        "kind": "enterprise-messaging-amqp",
        "credentials": {
          "protocol": ["amqp10ws"],
          "uri": "string",
          "management": [{
            "uri": "string",
            "oa2": {
              "clientid": "string",
              "clientsecret": "string",
              "tokenendpoint": "string"
            }
          }]
        },
        "vcap": {
          "label": "enterprise-messaging"
        },
        "outboxed": "boolean"
      }
    }
  }
}
```

### Kafka
```json
{
  "cds": {
    "requires": {
      "messaging": {
        "kind": "kafka",
        "credentials": {
          "brokers": ["string"],        // list of broker URLs
          "clientId": "string",
          "ssl": "boolean | object",
          "sasl": {
            "mechanism": "string",      // e.g., "plain", "scram-sha-256"
            "username": "string",
            "password": "string"
          }
        },
        "topic": "string",              // default topic name
        "outboxed": "boolean"
      }
    }
  }
}
```

### File-Based Messaging (Development)
```json
{
  "cds": {
    "requires": {
      "messaging": {
        "kind": "file-based-messaging",
        "file": "string",               // e.g., "~/.cds-msg-box"
        "outboxed": "boolean"
      }
    }
  }
}
```

### Redis Messaging
```json
{
  "cds": {
    "requires": {
      "messaging": {
        "kind": "redis-messaging",
        "credentials": {
          "hostname": "string",
          "port": "number",
          "password": "string",
          "tls": "boolean | object"
        },
        "vcap": {
          "label": "redis-cache"
        },
        "outboxed": "boolean"
      }
    }
  }
}
```

## Queue Services

### Persistent Queue
```json
{
  "cds": {
    "requires": {
      "queue": {
        "kind": "persistent-queue",
        "model": "string",              // "@sap/cds/srv/outbox"
        "maxAttempts": "number",        // default: 10
        "timeout": "string",            // e.g., "1h"
        "chunkSize": "number",          // default: 10
        "parallel": "boolean",          // default: true
        "_ignoredContext": ["string"]   // context fields to ignore
      }
    }
  }
}
```

### In-Memory Queue
```json
{
  "cds": {
    "requires": {
      "queue": {
        "kind": "in-memory-queue"
      }
    }
  }
}
```

## Scheduling Service

```json
{
  "cds": {
    "requires": {
      "scheduling": {
        "impl": "string",               // "@sap/cds/libx/queue/SchedulingService.js"
        "queued": "boolean",            // default: true
        "markerInterval": "string",     // e.g., "1h"
        "flushInterval": "string",      // e.g., "1h"
        "_optimisticMarkers": "boolean"
      }
    }
  }
}
```

## Remote Services

### OData Remote Service
```json
{
  "cds": {
    "requires": {
      "<service-name>": {
        "kind": "odata" | "odata-v2" | "odata-v4",
        "impl": "@sap/cds/srv/remote-service.js",
        "model": "string | string[]",   // path to service model
        "service": "string",            // service name in model
        "credentials": {
          "url": "string",              // service endpoint URL
          "headers": {
            "<header-name>": "string"
          },
          "authentication": "string"    // e.g., "BasicAuthentication"
        },
        "external": "boolean"
      }
    }
  }
}
```

### REST Remote Service
```json
{
  "cds": {
    "requires": {
      "<service-name>": {
        "kind": "rest",
        "impl": "@sap/cds/srv/remote-service.js",
        "credentials": {
          "url": "string",
          "headers": {
            "<header-name>": "string"
          }
        }
      }
    }
  }
}
```

## Platform Services

### Destinations
```json
{
  "cds": {
    "requires": {
      "destinations": {
        "credentials": {
          "clientid": "string",
          "clientsecret": "string",
          "uri": "string",
          "url": "string"
        },
        "vcap": {
          "label": "destination"
        }
      }
    }
  }
}
```

### Connectivity
```json
{
  "cds": {
    "requires": {
      "connectivity": {
        "credentials": {
          "onpremise_proxy_host": "string",
          "onpremise_proxy_port": "number",
          "onpremise_proxy_ldap_port": "number",
          "clientid": "string",
          "clientsecret": "string",
          "token_service_url": "string"
        },
        "vcap": {
          "label": "connectivity"
        }
      }
    }
  }
}
```

## Multitenancy

```json
{
  "cds": {
    "requires": {
      "multitenancy": "boolean | object",
      "db": {
        "multiTenant": "boolean",
        "vcap": {
          "label": "service-manager"  // for HANA MT
        }
      }
    }
  }
}
```

## VCAP Service Binding Schema

Service bindings in Cloud Foundry follow this structure:

```json
{
  "VCAP_SERVICES": {
    "<service-label>": [{
      "name": "string",               // service instance name
      "label": "string",              // service type
      "tags": ["string"],             // service tags
      "plan": "string",               // service plan
      "binding_name": "string",       // optional binding name
      "credentials": {
        // service-specific credentials
      }
    }]
  }
}
```

## Kubernetes Service Binding Schema (servicebinding.io)

```text
$SERVICE_BINDING_ROOT/
  <binding-name>/
    type                    # service type (e.g., "xsuaa", "hana")
    provider                # service provider
    <credential-key-1>      # each credential as a file
    <credential-key-2>
    ...
```

## Notes

- **Type Notation**: "string", "number", "boolean", "object", "array" indicate expected JavaScript types
- **Optional Fields**: Most credential fields depend on the specific service provider
- **Environment Variables**: All properties can be overridden via environment variables using the pattern:
  - `cds_requires_<service>_<property>=value`
  - `cds.requires.<service>.<property>=value` (in .env files)
- **Service Binding Matching**: CAP matches service bindings to `cds.requires` entries by:
  1. Service name
  2. Binding name
  3. Tags
  4. Kind
  5. Label
  6. Type
  7. `vcap.name` property

## See Also

- [cds.env Documentation](./cds-env.md)
- [cds.connect Documentation](./cds-connect.md)
- [Service Bindings Guide](../guides/service-bindings.md)
