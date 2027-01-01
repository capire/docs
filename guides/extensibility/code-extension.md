---
description: >
  Reference for the code-extension sandbox: engines, configuration, handler files, the sandbox API, event scope, query rules, the security model, forbidden constructs, and quarantine behavior.
---

# Code Extension Reference

[[toc]]

## Introduction

Code extensions run tenant-supplied JavaScript handlers **sandboxed** on the application, via the `@sap/cds-oyster` plugin. It registers a `code-extensibility` service for runtime execution. In multitenant applications, the sidecar validates and activates handlers at `cds push`. Extension developers can also test handlers in a standalone local project.

This page is the shared reference for both extensibility guides:

- [Business Logic Extensibility](business-logic) — declaring **pre-defined extension points** on a dedicated service (the recommended default).
- [Opening Regular Services](business-logic-advanced) — opening regular services to CRUD, before/after, and after-READ handlers once you control which extensions reach which tenant.

See those guides for the end-to-end walkthroughs; the sections below document the sandbox itself.

## The Sandbox {#sandbox}

Extension handlers never run as ordinary Node.js modules on the tenant. They run in a sandbox that constrains what they can reach. There are two engines:

| Sandbox    | When                                    | Characteristics                                        |
|------------|-----------------------------------------|--------------------------------------------------------|
| **mocked** | local `development` profile (`cds watch`) | in-process, permissive — fast iteration                |
| **wasm**   | production, and `cds watch --profile wasm`      | isolated WebAssembly runtime; enforces the runtime restrictions |

The plugin picks the engine automatically. **Every multitenant setup uses `wasm`** — the realistic push flow always runs the isolated engine. The permissive `mocked` engine is a single-tenant local-development convenience, selected only when `code-extensibility.sandbox` is `mocked` and the app is single-tenant. Because production is always `wasm`, verify under `cds watch --profile wasm` before pushing.

CAP Java always executes extension handlers in the sandbox.

### Debugging and `console` {#debugging}

How you inspect a handler depends on where it runs. The step debugger and `console` are available in different combinations across the three ways a handler executes:

| Where it runs | Step debugger | `console.log` |
|---------------|---------------|---------------|
| **mocked** (local `cds watch`, single-tenant dev) | ✅ breakpoints bind; runs in-process | ✅ prints |
| **local wasm** (`cds watch --profile wasm`) | ❌ isolated runtime, no attach point | ✅ prints (forwarded to the host console) |
| **pushed** (`cds push` to a tenant) | ❌ | ❌ not allowed in deployed extensions |

**Mocked: full debugger.** The `mocked` engine runs each handler **in-process**, executing your handler file as its own source (the sandbox sets the file path as the script's `sourceURL`). That makes handlers debuggable like any other Node.js code:

```sh
cds watch --debug        # or --inspect-brk to also break on the first line
```

Attach your editor's Node debugger (VS Code's JavaScript debugger, Chrome DevTools, …) and set a breakpoint in `srv/<Service>/on-<action>.js` or any CRUD handler file. Execution stops there on the next call, so you can step through the handler, inspect `req`, `req.data`, and `this.entities`, and evaluate `SELECT` / `cql` in the debug console.

**Local wasm: no debugger, but `console` works.** The `wasm` engine runs handler code in an isolated WebAssembly runtime with no attach point, so breakpoints do not bind. In standalone local development, the host accepts `console.debug`, `console.error`, `console.info`, `console.log` and `console.warn`.

**Deployed diagnostics.** Deployed extensions must not use `console`. Static validation at `cds push` rejects console references along with the other [forbidden constructs](#forbidden). The host rejects console callbacks before logging and quarantines the extension, even if the handler catches the error. Use `req.info` or `req.warn` for deployed diagnostics.

## Configuration {#config}

The plugin auto-registers `cds.requires.code-extensibility` with profile-aware defaults, so most projects need no configuration. The following options apply to Node.js:

| Option | Effective default | Meaning |
|--------|-------------------|---------|
| `sandbox` | `mocked` in standalone development, `wasm` in multitenant execution | Execution engine. |
| `maxTime` | `3000` | Execution time per call, in milliseconds. |
| `maxMemory` | `4` | Sandbox memory, in MiB (1,048,576 bytes per MiB). |
| `maxCallbacks` | `100` | Maximum callback invocations per sandbox call. |
| `maxDepth` | `10` | Maximum depth of nested sandbox calls. |
| `maxCallbackPayload` | `10240` | Maximum serialized callback payload size, in bytes. |
| `maxCQNDepth` | `10` | Maximum CQN JSON nesting depth. |
| `maxResultSize` | `1000` | Maximum rows fetched by one query. See [Queries](#queries). |
| `continueOnError` | `false` | System-error handling. A failed handler still rejects its request. |
| `limitedAfterRead` | `false` | When `true`, after-READ handlers may change only returned virtual fields. |
| `limitedPropChanges` | `false` | When `true`, handlers may change only extension-added fields in request data and existing results. See [Extension Fields Only](#extension-fields-only). |

To customize execution, merge the relevant configuration into your project's existing file. The Node.js example forces `wasm` and shows the limit defaults. Java uses its own configuration properties:

::: code-group

```json [package.json]
{
  "cds": {
    "requires": {
      "code-extensibility": {
        "sandbox": "wasm",
        "maxTime": 3000,
        "maxMemory": 4,
        "maxCallbacks": 100,
        "maxDepth": 10,
        "maxCallbackPayload": 10240,
        "maxCQNDepth": 10,
        "maxResultSize": 1000,
        "continueOnError": false,
        "limitedAfterRead": false,
        "limitedPropChanges": false
      }
    }
  }
}
```
```yaml [srv/main/resources/application.yaml]
cds:
  code-extensions:
    enabled: true # main switch
    allowWriteStatements: true # switch to enable support for CUD statements
    limits:
      max-callback-calls: 100       # max callback invocations (default 100)
      max-execution-time: PT3S      # per-call time budget as duration (default 3000 ms)
      max-allocated-memory: 4194304 # memory budget in bytes (default 4 MiB)
      max-call-stack-depth: 10      # max nested sandbox calls (default 10)
```
:::

::: warning Node.js: Don't add this block just to enable the feature
This block only *customizes* an already-registered service. Adding it for the default case (e.g. `"code-extensibility": true`) overrides the plugin's profile-aware defaults.
:::

Inspect the Node.js configuration with `cds env get requires.code-extensibility`, adding the same `--profile` as your server. This shows the resolved configuration, not every effective runtime default. Options defaulted internally may not appear in the output. Missing or `null` time, memory and call-depth limits retain their effective defaults.

- Set `limitedAfterRead: true` to restrict changes to returned **virtual fields only**. This controls response edits independently of the Node.js one-row execution rule.
- Set `limitedPropChanges: true` only when your extension contract excludes changes to base fields. It is independent of `limitedAfterRead` and is off by default.
- Adjust the resource limits for your workload. Keep query pages small enough to fit both `maxResultSize` and `maxMemory`.

## Handler Files {#files}

Handlers live in service-named folders, one file per binding:

```zsh
srv/
└─ <ServiceName>/
   ├─ on-<action>.js             # unbound action or event
   └─ <EntityName>/
      ├─ before-<CUD|UPSERT>.js  # before Create/Update/Delete/Upsert
      ├─ after-<CRUD|UPSERT>.js   # after Create/Read/Update/Delete/Upsert
      └─ on-<action>.js          # bound action or function
```

Use the fully qualified service name, including its namespace, for the service folder. Service, entity and operation names are case-sensitive. A leading `#` makes a generated handler inactive. Remove it after implementing the handler. CRUD event names use uppercase, such as `before-CREATE.js`. Modeled events belong at service level, not inside entity folders. `before-READ`, `on-READ` and draft-specific events are not supported.

## Sandbox API {#api}

Inside a handler you get a constrained but familiar surface:

- `req.data`: a copy of the action parameters / payload. Changes reach the host through [request-data write-back](#write-back).
- `req.subject`: the addressed entity set.
- `req.reject(code, msg)` / `req.error` / `req.warn` / `req.info` / `req.notify`: outcome and messages. Message texts resolve against the extension's `i18n` / `messages` bundles for the request locale, so you can pass a text key in place of a literal.
- `this.entities`, CRUD (`this.read`, `this.insert`, `this.create`, `this.update`, `this.delete`), `this.exists(…)`: scoped to the current service's entities. `this.create` is an alias for `this.insert`.
- `this.<action>(params)` / `this.<function>(params)`, `this.emit(event, data)`: calls to modeled unbound operations and events of the current service. See [Service Calls](#service-calls).
- `SELECT` / `INSERT` / `UPDATE` / `DELETE`, and the `cql` / `expr` / `ref` / `val` builders: the [query surface](#queries).
- `utils.uuid()`: generate a UUID.
- `utils.i18n(key)`: look up `key` in the extension's `i18n` text bundle, resolved for the request locale.
- `console`: local diagnostics through `debug`, `error`, `info`, `log` and `warn`. Console use is prohibited in deployed extensions. Use `req.info` or `req.warn` for deployed diagnostics. See [Debugging and `console`](#debugging).

The Node.js sandbox receives only the following request properties, not a full CAP request:

| Property | Meaning |
|----------|---------|
| `req.event` | The CRUD event or operation name. |
| `req.data` | Action parameters or request data. READ and DELETE receive `{}`. |
| `req.subject` | The CQN resource reference, including keys when the request addresses a resource. |
| `req.target.name` | The target's qualified name. Full target metadata is not exposed. |
| `req.results` | Existing results when the invocation provides them. after-READ receives a one-element array. |
| `req.locale` | The request locale, also used by message lookup. |

This is the supported API. WASM handlers request host work through callbacks whose payloads the host validates. Static source checks provide additional diagnostics, as described in [Forbidden Constructs](#forbidden).

Handlers need not be `async`; a plain synchronous function is fine when no query or service call is involved.

::: warning No `req.user` in the sandbox
The sandbox does not expose `req.user`. If a handler needs the acting identity, the provider must pass it as an **action parameter**.
:::

### Request-Data Write-Back {#write-back}

Both Node.js engines give handlers a JSON copy of `req.data`. After a handler finishes, the host JSON-normalizes the returned data and merges its own properties into the original request. Deleting a top-level property from the copy does not delete it from the host request. Setting a field to `null` supplies an explicit value.

Missing or `null` data produces no write-back. Otherwise, the returned data must be a record. Write-back rejects own `__proto__` keys at any depth, including inside arrays. For modeled records, it also rejects names inherited from `Object.prototype`, such as `constructor` or `toString`, unless they are explicitly modeled elements.

For CREATE, UPDATE and provider-initiated UPSERT, Node.js applies CAP input cleansing and model validation before merging changes. Cleansed fields, such as readonly, computed and applicable immutable fields, retain their original values, including values supplied by provider handlers and fields in nested compositions. Changed keys, unmodeled fields, cleared structures containing protected fields and constraint violations reject the request. CREATE and full PUT require mandatory fields. Partial UPDATE does not require fields absent from the payload.

These checks preserve model constraints, not every business rule. Providers still control authorization and application invariants. Keep required writes under [provider control](business-logic#safe-extension-service).

### Extension Fields Only {#extension-fields-only}

Node.js providers can set `limitedPropChanges: true` to restrict changes to fields added by an extension. The option defaults to `false` and does not replace or change `limitedAfterRead`.

The check compares the effective model with the base application model. For a local extension project, the base is its declared `extends` project. With feature toggles, the application base includes those features. Local extension projects with feature toggles are not supported by this option.

- Changes to base fields are rejected, including base virtual fields. Adding an association in an extension does not make its target's base fields writable.
- Extension-added fields may change, including fields within existing base structures. Base structures and arrays cannot be added or removed. Extension-added arrays can change size, subject to their modeled fields and the other write-back checks.
- The check applies to `req.data` and results written back over existing application results. Results produced by an `on` handler are not restricted by this option because there are no existing application results to protect. Other output and model checks still apply.

For example, if a tenant adds `Travel.xyz`, an after-READ handler can set `xyz`. Changing the base field `Description` instead rejects the request with `CODE_EXT_MUTATION` and an error such as `Extension cannot modify req.results[0].Description: element exists in the base model`. The violation also quarantines the extension. Review and test the provider's chosen policy before activating it for existing extensions.

### Service Calls {#service-calls}

Use the short modeled name, for example `await this.checkBudget({ customerID, delta })` or `await this.emit('TravelCreated', data)`. Both Node.js engines resolve the name to a definition of the correct kind owned by the current service before dispatch. Bound operations, foreign-service members, malformed event names and inherited definition properties are rejected. An explicitly modeled name such as `toString` remains valid.

Operation parameters and declared return values, and supplied event fields, are validated against the CDS model. These checks do not make an operation's implementation extensible: `@extensible.code: false` still allows a handler to call a provider-implemented helper.

Operation callbacks accept only the operation name and its data. Extensions cannot supply another user or tenant, headers, or a query in that callback. CAP dispatch preserves the calling request's identity and tenant.

## Event Scope {#events}

A handler binds to an **action or event** (bound or unbound) or, on an opened entity, to a **CRUD event**. Actions and events are the surface of [pre-defined extension points](business-logic#extension-point); opening a regular entity additionally enables the CRUD handlers below.

| When     | What                                  | Behavior |
| :------- | :------------------------------------ | :------- |
| `before` | Create, Update, Upsert                 | Manipulate `req.data` for custom calculations. Validate input and reject requests. |
| `before` | Delete                                | Validate or prevent deletion. `req.data` is always `{}` — use `req.subject` to identify the record. |
| `after`  | Read, Create, Update, Delete, Upsert    | Manipulate `req.results` after the `on` handler has completed successfully. Signature is `(result, req)`, where `result` equals `req.results`. |

- **Node.js: after-READ runs only for exactly one returned top-level row.** Empty results and results with multiple rows skip the extension in both `mocked` and `wasm` modes. Keys, filters, `where` clauses and `SELECT.one` do not decide eligibility; the actual row count does. A collection query with `$top=1` is eligible when it returns one row. The handler receives a one-element array as `result` and `req.results`. A root row can still contain expanded collections, which remain subject to deep result validation.
- Handlers fire **after** the draft workflow; draft-specific events are not currently supported.
- Sandboxed code runs within the CAP event loop alongside other handlers; execution order relative to other handlers is **not guaranteed**.
- **after-READ does not recurse.** Nested reads inside the sandbox do not re-fire after-READ handlers, so virtual fields populated there are not filled on nested results. This prevents runaway recursion.
- **Provider-initiated UPSERT requests can invoke before/after-UPSERT handlers.** This does not permit issuing an UPSERT query from inside a sandbox handler.

## Queries {#queries}

Handlers build queries with [Core QL](../protocols/hcql/core-ql). The sandbox uses Core QL 2.5.7 and applies HCQL query restrictions before service dispatch in both Node.js engines. The language reference describes syntax. The rules below define what an extension may run:

- A query has exactly one top-level key: `SELECT`, `INSERT`, `UPDATE` or `DELETE`. Additional operations and metadata are rejected. Handler-issued UPSERT is rejected, including `this.upsert`, tagged-template and direct-CQN forms. Provider-initiated UPSERT requests can still invoke UPSERT event handlers.
- Targets must be keyed entities exposed by the current service. Local names and fully qualified names of that service are accepted. Database entities, other services and navigation through associations to non-exposed targets are rejected. Node.js uses the effective request model, including tenant extensions.
- Every field-reference segment must resolve in its model scope. Association paths, compositions, structured fields, expand and inline projections remain available within that boundary. Nested projections use their own scopes. Projection aliases are available in ORDER BY, not WHERE, HAVING, GROUP BY or sibling columns.
- UPDATE and DELETE must address one resource through a complete key predicate on the final subject segment. All composite keys must appear exactly once, joined by `and`; positional scalar keys are also accepted. A top-level `where` clause does not establish this scope, even if it contains every key. Filters on the final subject segment must contain complete key equalities; other conditions belong in the top-level `where` clause.
- Updates use literal record data, including nested composition data. CQN `UPDATE.with` and tagged SET clauses are rejected, including constant assignments. The fluent `.set({...})` and `.with({...})` alias produce `UPDATE.data`. Arrays, primitives and `null` are rejected as the root update data; an UPDATE without assignments remains a no-op.
- INSERT accepts only `.entries({...})` or `.entries([{...}, ...])`, normalized to a non-empty array of records, and must target an entity directly. Navigation targets and CQN `as`, `from`, `rows`, `values` and `columns` are rejected, including alongside `entries`.
- Expression tokens, functions, pseudo variables and properties use allowlists. Nested SELECTs, JOINs, SET sources, casts, native hints and locks are rejected. Function arguments must be positional; references in arguments and nested expressions are validated. `$user.id`, `$locale`, `$now`, `$at`, `$search` and modeled `$self` references are supported. Literal objects inside `val`, `INSERT.entries` and `UPDATE.data` remain data. CAP applies data validation and authorization during service dispatch.

Use a keyed subject and a literal update record:

```js
module.exports = async function (req) {
  const { Orders } = this.entities
  await UPDATE.entity(Orders.name, { ID: req.data.orderID })
    .set({ title: req.data.title })
}
```

For DELETE, use `DELETE.from(Orders.name, { ID: req.data.orderID })`. An additional `where` condition can narrow an already keyed write. For a bound action, `req.subject` already contains the resource key and can be passed directly to UPDATE or DELETE. For bulk writes or database expressions, call a provider-implemented action exposed by the service.

The allowed functions are `count`, `sum`, `avg`, `min`, `max`, `ceil`, `floor`, `round`, `length`, `trim`, `concat`, `startswith`, `endswith`, `contains`, `tolower`, `toupper`, `substring`, `indexof`, `date`, `time`, `year`, `month`, `day`, `hour`, `minute`, `second`, `days_between`, `weeks_between`, `months_between` and `years_between`. Functions outside this list and raw window-suffix tokens are rejected. GROUP BY and HAVING remain available through `cql` tagged templates.

Query syntax is limited to 100 nesting levels, 10,000 nodes and 100 segments per reference path. The configured `maxCallbackPayload` and `maxCQNDepth` limits also apply to the complete callback payload, including write data. Providers can set tighter limits but cannot disable the syntax checks.

### Query Builders {#query-builders}

Use entities from `this.entities` as query targets. Await a query to run it through the current service and request transaction.

| Builder | Supported forms |
|---------|-----------------|
| SELECT | `SELECT.from(entity)`, `SELECT.one.from(entity, key)`, tagged columns with ``SELECT`ID, title`.from(entity)``, `SELECT.distinct`, and `SELECT.from.localized(entity)`. |
| Read clauses | `.columns(...)`, `.where(...)`, `.orderBy(...)`, `.groupBy(...)`, `.having(...)` and `.limit(rows, offset)`. `.top(rows)`, `.skip(offset)` and `.offset(offset)` are pagination aliases. |
| INSERT | `INSERT.into(entity).entries(record)` or `.entries(records)`. |
| UPDATE | `UPDATE.entity(entity, key).set(record)`. `.with(record)` is an alias. |
| DELETE | `DELETE.from(entity, key)`. |
| Helpers | `cql` parses a query, `ref` constructs a reference, `val` a scalar literal, and `expr` an expression or literal list. |

`rows` and `offset` must be non-negative integers, including in nested read limits. Templates bind scalars or lists of scalars. Do not interpolate objects returned by `ref`, `val` or `expr` into templates. Put field names and expressions in the template itself. The sandbox's type declarations provide completion for supported builder forms. Query construction does not bypass the restrictions above.

The sandbox checks each query result against `maxResultSize`, **1,000 rows by default**, in both engines. If the service returns more rows, the query fails with `The maximum allowed number of fetched rows (1000) has been exceeded`. CAP's [implicit pagination](../services/served-ootb#implicit-pagination) can truncate the result earlier without a sandbox error, so a successful query does not mean you fetched the complete set. Page explicitly with `.limit(rows, offset)` within both limits, as shown in [Paginated Reads](business-logic-advanced#pagination). Large rows can still exceed `maxMemory` even when the row count fits.

### Deep Operations {#deep-operations}

Deep reads expand associations and compositions. Deep writes persist composed children through the current service. Use [composition models](../domain/index#modeling-document-structures) supported by CAP's [deep reads and writes](../services/served-ootb#deep-reads-and-writes). The [Core QL deep-update reference](../protocols/hcql/core-ql#deep-updates) explains the language semantics.

#### Deep UPDATE {#deep-update}

Assume the service exposes `Orders`, with key `ID` and a `lineItems` composition of many `LineItems`. Each item has an integer `ID` key and a `quantity`. An order currently has six items, with IDs one through six and quantities matching their IDs. IDs seven and eight do not yet exist. The handler receives its `orderID` as an action parameter:

```js
module.exports = async function (req) {
  const { Orders } = this.entities
  await UPDATE.entity(Orders.name, { ID: req.data.orderID }).set({
    lineItems: [
      { ID: 4, quantity: 14 },
      { ID: 5, quantity: 15 },
      { ID: 6, quantity: 16 },
      { ID: 7, quantity: 7 },
      { ID: 8, quantity: 8 }
    ]
  })
}
```

The supplied array describes the final item collection. CAP deletes items one through three, updates items four through six, and creates items seven and eight. Include every existing item you want to retain, even if its values stay unchanged.

Omitting `lineItems` leaves that composition unchanged. Supplying `lineItems: []` deletes all its children. For a to-one composition, supply `null` to delete the child. These rules apply recursively to nested compositions, so one UPDATE can change several levels of a document.

Use the element names from the effective service model in the payload, including flattened names for structured properties when the model exposes them.

#### Deep READ, INSERT, and DELETE {#deep-read-insert-delete}

Within a handler, expand a composition to read the root and its children:

```js
module.exports = async function (req) {
  const { Orders } = this.entities
  const order = await SELECT.one.from(Orders)
    .columns`ID, lineItems { ID, quantity }`
    .where({ ID: req.data.orderID })
  return order
}
```

For a [deep INSERT](../services/served-ootb#deep-insert), pass the root and nested composition data to `INSERT.into(Orders).entries({ ... })`. CAP creates the document and fills in child foreign keys. A [DELETE on the root](../services/served-ootb#deep-delete), such as `await DELETE.from(Orders.name, { ID: req.data.orderID })`, also deletes its composition descendants.

CAP applies a deep write atomically within the request transaction. Rejecting the request rolls back changes at every composition level. In Node.js, root entity authorization and root CRUD handlers govern the operation.

Deep queries use the configured callback payload and CQN depth limits. Refer to [Configuration](#config).

## Security Model {#security}

Code extensions run tenant-supplied code on a shared application. WASM isolation, validated host callbacks and CAP request context define the execution boundary. Static push-time checks provide supplementary source diagnostics. The following describes the Node.js host implementation.

**WebAssembly isolates execution.** In multitenant setups, `@sap/oyster-runtime` runs handlers in the `wasm` engine. Host work crosses the boundary through JSON callbacks rather than shared request objects. The mocked engine runs in-process for local development and is not a production isolation boundary.

**The sandbox provides a limited service facade.** The documented API exposes copied request properties and service-scoped builders. Host adapters resolve the effective service model and run supported operations through CAP with the request context. CAP owns request-user authorization and transaction handling.

**Host callbacks check service membership before dispatch.** Operation and event names must resolve to modeled members of the correct kind in the current service. The host validates operation parameters, declared return values and supplied event fields. These checks are separate from the [request-data write-back checks](#write-back).

**Query validation checks actual CQN.** Both Node.js adapters apply the [query rules](#queries) before CAP dispatch, including for dynamically built queries. The checks require one supported operation, resolve its target within the service, restrict write containers, require keyed writes and validate expression shapes and complete model paths. These checks complement CAP authorization.

**Output checks cover every sandbox channel.** Node.js rejects `__proto__`, `constructor` and `prototype` keys at any depth in results, action return values, messages, errors, thrown exceptions, and event or operation data. after-READ rows must remain records. Event data must contain only modeled event fields. Request data follows the separate [write-back rules](#write-back).

## Forbidden Constructs {#forbidden}

The static linter supplements the [Security Model](#security) by reporting recognized unsupported constructs in source. It does not resolve every dynamic expression. Dynamically assembled property access and constructor-based evaluation can evade its diagnostics. The installed runtime does not enforce a prohibition on handler-initiated dynamic code generation. The host checks actual query payloads, service membership and request-data write-back independently of source scanning.

The following source constructs produce a `422` validation error when recognized by the static check at push/build time. This check does not run during local `cds watch`.

| Not allowed in a handler | Instead |
|--------------------------|---------|
| `console`, `debugger` | Fine locally for tracing, but rejected at push. Use `req.info` / `req.warn` for diagnostics that must ship; see [Debugging and `console`](#debugging). |
| `require(...)` / imports | Extract shared logic into a service action and call it via `this.<action>(…)`. |
| `throw` | Signal outcomes with `req.reject` / `req.error`. |
| `await` on anything other than a CQL query or a `this.*` call | Only data-access is asynchronous; other work must be synchronous. |
| Direct references to `Object`, `Reflect`, `Symbol`, `Proxy`, `global`, `globalThis`, `eval`, `Function`, `_oy` and `Javy`. Statically detected `prototype` / `__proto__` access and generator functions. | Use the supported API and ordinary modeled field names. |

## Quarantine {#quarantine}

When a handler raises an *unhandled* runtime error — as opposed to a deliberate `req.reject` / `req.error` — the sandbox **quarantines** it: the extension is flagged (`isBlockedCode` / `blockedCodeReason` on `cds.xt.Extensions`) and silently skipped **for the whole tenant** until the next successful push clears the flag. Nothing notifies the subscriber.

Providers should make it an operations task to watch `cds.xt.Extensions` for blocked extensions and reach out to the extension developer to fix and re-push. Handlers should signal outcomes with `req.reject` / `req.error`, never `throw`.

Host validation failures, including invalid sandbox output and `CODE_EXT_MUTATION`, also quarantine the extension. Quarantine happens asynchronously, so the failed request and the blocked flag may become visible at different times.

## Troubleshooting {#troubleshooting}

| Symptom | Cause / Fix |
|---------|-------------|
| `cds add ext-handler` generates nothing | No local _srv/*.cds_ imports the base model. Add one (see [Business Logic Extensibility](business-logic#developer)). |
| No completion for `req.data` or `this.entities` | In the extension project, run `cds add typer`, `npm install`, and `npx cds-typer "*" --outputDirectory @cds-models` after pulling the base model. Keep the handler's sandbox-globals reference and JSDoc header. |
| Missing table or column after a provider-model change | Stop the host and sidecar, restart the sidecar, upgrade existing tenants, and restart the host. Then pull the updated base model. See [Refresh After Provider Changes](customization#refresh-provider-model). |
| Stubs generated for unrelated services | `ext-handler` covers the whole model; use `--filter <action>` or delete the extras — non-`@extensible.code` services won't push. |
| `422` validation error on push | Check the named finding. A [forbidden construct](#forbidden) requires a source change. A code-permission finding requires the provider to open the target or the extension developer to use an already-open target. |
| Push not processed | `@sap/cds-oyster` missing in the provider's `mtx/sidecar`. |
| Handler never fires locally | The provider's `before(...)` wiring isn't in the pulled model; re-provide it in _srv/server.js_ (see [Business Logic Extensibility](business-logic#test-locally)). |
| Handler silently skipped for the whole tenant | An **unhandled runtime error** blocks the extension (`isBlockedCode`); see [Quarantine](#quarantine). Fix the handler and re-push. Use `req.reject`/`req.error`, never `throw`. |
| `422 … not permitted` mentioning `@extensible.code` | Extensions may not carry `@extensible.code` themselves — it's a provider-only annotation. Remove it from the extension model. |
| Breakpoints don't bind / debugger won't stop | You're on the `wasm` engine (a multitenant app, or `sandbox: wasm`). Breakpoints only work in the single-tenant `mocked` engine; see [Debugging and `console`](#debugging). |
| Handler file is not found | Use the fully qualified service folder and exact entity/operation name, check case, and remove an inactive leading `#`. See [Handler Files](#files). |
| Handler phase is rejected | Use a supported [event and phase](#events). `before-READ`, `on-READ` and draft events are not supported. |
| UPDATE or DELETE is rejected as not to-one | Address the final subject segment by its complete key. A top-level WHERE alone is not sufficient. See [Queries](#queries). |
| `CODE_EXT_MUTATION` | The provider enabled `limitedPropChanges` and the handler changed a protected base field or container. Change only extension-added fields, or agree a different extension contract with the provider. Re-push after correcting the handler. |

## Upgrading Existing Extensions {#upgrading}

Before upgrading to Oyster 1.0, test existing handlers in both the local mocked and WASM engines:

- Replace WHERE-only UPDATE and DELETE with keyed subjects. Replace database expressions in UPDATE with literal values, or delegate them to provider-implemented helper actions.
- Use tagged SELECT columns instead of `SELECT.columns`, and `SELECT.from.localized` instead of `SELECT.localized`. Bind scalar values or literal lists, not expression objects.
- Keep written data within the effective model. Do not overwrite protected fields or return reserved keys through sandbox output channels.
- Enable `limitedPropChanges` only as an explicit provider policy decision. Its default is `false`.

Providers must preserve their [extension contracts](business-logic#contracts) across later upgrades. Refer to the package's [changelog](https://github.tools.sap/cap/cds-oyster/blob/main/CHANGELOG.md) for release changes. For incidents, use your provider's support process. Package issues can be reported in the [CDS-Oyster repository](https://github.tools.sap/cap/cds-oyster/issues).
