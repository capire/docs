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
| **pushed** (`cds push` to a tenant) | ❌ | ❌ rejected by static checks and multitenant host callbacks |

**Mocked: full debugger.** The `mocked` engine runs each handler **in-process**, executing your handler file as its own source (the sandbox sets the file path as the script's `sourceURL`). That makes handlers debuggable like any other Node.js code:

```sh
cds watch --debug        # or --inspect-brk to also break on the first line
```

Attach your editor's Node debugger (VS Code's JavaScript debugger, Chrome DevTools, …) and set a breakpoint in `srv/<Service>/on-<action>.js` or any CRUD handler file. Execution stops there on the next call, so you can step through the handler, inspect `req`, `req.data`, and `this.entities`, and evaluate `SELECT` / `cql` in the debug console.

**Local wasm: no debugger, but `console` works.** The `wasm` engine runs handler code in an isolated WebAssembly runtime with no attach point, so breakpoints do not bind. In standalone local development, the host accepts `console.debug`, `console.error`, `console.info`, `console.log` and `console.warn`.

**Pushed: `console` is rejected.** Static validation at `cds push` flags console references along with the other [forbidden constructs](#forbidden). The Node.js host also rejects console callbacks in production or multitenant execution, including calls assembled dynamically. Use `req.info` or `req.warn` for deployed diagnostics.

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
        "limitedAfterRead": false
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

Inspect the Node.js configuration with `cds env get requires.code-extensibility`, adding the same `--profile` as your server. This shows the resolved configuration, not every effective runtime default. `maxCallbacks`, `maxCallbackPayload`, `maxCQNDepth`, `continueOnError`, `limitedAfterRead` and `maxResultSize` are defaulted internally when absent, so they may not appear in the output.

- Set `limitedAfterRead: true` to restrict changes to returned **virtual fields only**. This controls response edits independently of the Node.js one-row execution rule.
- Added virtual fields do not bypass identity checks. Unchanged JSON and expanded data remain valid, and modeled nested records receive the same field checks.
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
      └─ on-<action>.js          # bound action or event
```

## Sandbox API {#api}

Inside a handler you get a constrained but familiar surface:

- `req.data`: the action parameters / payload.
- `req.subject`: the addressed entity set.
- `req.reject(code, msg)` / `req.error` / `req.warn` / `req.info` / `req.notify`: outcome and messages. Message texts resolve against the extension's `i18n` / `messages` bundles for the request locale, so you can pass a text key in place of a literal.
- `this.entities`, CRUD (`this.read`, `this.update`, …), `this.exists(…)`, `this.emit(…)`: scoped to the `@extensible.code` service's entities only.
- `SELECT` / `INSERT` / `UPDATE` / `DELETE`, and the `cql` / `expr` / `ref` / `val` builders: the [query surface](#queries).
- `utils.uuid()`: generate a UUID.
- `utils.i18n(key)`: look up `key` in the extension's `i18n` text bundle, resolved for the request locale.
- `console`: local diagnostics through `debug`, `error`, `info`, `log` and `warn`. Static push checks and Node.js production/multitenant callbacks reject console use. Use `req.info` or `req.warn` for deployed diagnostics. See [Debugging and `console`](#debugging).

This is the supported API. WASM handlers request host work through callbacks whose payloads the host validates. Static source checks provide additional diagnostics, as described in [Forbidden Constructs](#forbidden).

Handlers need not be `async`; a plain synchronous function is fine when no query or service call is involved.

Node.js validates the output envelope before applying changes or forwarding messages and errors. A present exception must be an object. After-READ results must contain records. Own JSON property names `__proto__`, `constructor` and `prototype` are reserved recursively, including in opaque JSON values, action returns and message/error arguments. These words remain valid as string values. Mocked execution copies request, callback and exception data through JSON, but remains a local development facility.

Write-back for provider-initiated CREATE, UPDATE and UPSERT uses CAP input cleansing and validation. Existing readonly, computed, managed and applicable immutable values survive extension edits, including nested values. Existing keys cannot change. Clearing a structure containing protected fields is rejected. Supplied writable values must satisfy model constraints. CREATE and full PUT input require mandatory fields, while partial UPDATE does not require absent fields. Full PUT cleanses with update semantics before checking mandatory input, preserving immutable values.

::: warning No `req.user` in the sandbox
The sandbox does not expose `req.user`. If a handler needs the acting identity, the provider must pass it as an **action parameter**.
:::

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

Handlers use the standard CAP query language, with a few sandbox rules:

- Queries are scoped to the **current service's** entities only; reaching for database tables or other services is rejected. This is the data-access fence.
- For queries issued inside handlers, Node.js accepts exactly one SELECT, INSERT, UPDATE or DELETE operation. Handler-issued UPSERT is rejected, including `this.upsert`, tagged-template and direct-CQN forms. This restriction does not affect UPSERT event handlers for provider-initiated requests.
- `INSERT` accepts only nonempty `.entries({…})` input. Rows, values and source-query forms are not supported.
- Node.js validates modeled targets and references throughout query syntax, including navigation filters, expressions and expand/inline clauses. Nested SELECT, SET and join syntax is rejected wherever it appears. Association paths, expansions, local aliases and supported scalar expressions remain available. Literal JSON in `val` and entries remains data and still receives JSON-key and field validation.
- Some fluent clauses, such as `.groupBy` and `.having`, aren't exposed; use a ``cql`…` `` tagged template for supported query clauses. Locking and streaming APIs are not exposed to sandbox handlers.
- The Node.js sandbox checks each query result against `maxResultSize`, **1,000 rows by default**, in both engines. If the service returns more rows, the query fails with `The maximum allowed number of fetched rows (1000) has been exceeded`. CAP's [implicit pagination](../services/served-ootb#implicit-pagination) can truncate the result earlier without a sandbox error, so a successful query does not mean you fetched the complete set. Page explicitly with `.limit(rows, offset)` within both limits, as shown in [Paginated Reads](business-logic-advanced#pagination). Large rows can still exceed `maxMemory` even when the row count fits.

## Security Model {#security}

Code extensions run tenant-supplied code on a shared application. WASM isolation, validated host callbacks and CAP request context define the execution boundary. Static push-time checks provide supplementary source diagnostics. The following describes the Node.js host implementation.

**WebAssembly isolates execution.** In multitenant setups, `@sap/oyster-runtime` runs handlers in the `wasm` engine. Host work crosses the boundary through JSON callbacks rather than shared request objects. The mocked engine runs in-process for local development and is not a production isolation boundary.

**The sandbox provides a limited service facade.** The documented API exposes copied request properties and service-scoped builders. Host adapters resolve the effective service model and run supported operations through CAP with the request context. CAP owns request-user authorization and transaction handling.

**Host callbacks validate requests before dispatch.** Operation and event callbacks accept only `event` and `data`, resolve the expected definition kind and validate supplied values. They reject caller-provided metadata such as `user`, `query` and `target`. JSON checks reject reserved own property names across callback and output payloads. Console callbacks enforce production and multitenant restrictions at the host.

**Query validation enforces the service scope.** The host checks targets and references throughout the actual CQN, including dynamically built queries. Database-level and foreign-service targets, hidden subqueries and unsupported operations are rejected before dispatch. Both adapters dispatch the validated parsed object. These checks complement CAP authorization rather than replacing it.

## Forbidden Constructs {#forbidden}

The static linter supplements the [Security Model](#security) by reporting recognized unsupported constructs in source. It does not resolve every dynamic expression. Dynamically assembled property access and constructor-based evaluation can evade its diagnostics. The installed runtime does not enforce a prohibition on handler-initiated dynamic code generation. Host callback and output checks therefore validate actual payloads independently of source scanning.

The following source constructs produce a `422` validation error when recognized by the static check at push/build time. This check does not run during local `cds watch`. Console callbacks have a separate host restriction, as described in [Debugging and `console`](#debugging).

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

## Troubleshooting {#troubleshooting}

| Symptom | Cause / Fix |
|---------|-------------|
| `cds add ext-handler` generates nothing | No local _srv/*.cds_ imports the base model. Add one (see [Business Logic Extensibility](business-logic#developer)). |
| No completion for `req.data` or `this.entities` | In the extension project, run `cds add typer`, `npm install`, and `npx cds-typer "*" --outputDirectory @cds-models` after pulling the base model. Keep the handler's sandbox-globals reference and JSDoc header. |
| Missing table or column after a provider-model change | Stop the host and sidecar, restart the sidecar, upgrade existing tenants, and restart the host. Then pull the updated base model. See [Refresh After Provider Changes](customization#refresh-provider-model). |
| Stubs generated for unrelated services | `ext-handler` covers the whole model; use `--filter <action>` or delete the extras — non-`@extensible.code` services won't push. |
| `422` validation error on push | A [forbidden construct](#forbidden) in a handler (`console`, `require`, `throw`, `Object`, stray `await`, …). The message names the file and offending name; remove it. |
| Push not processed | `@sap/cds-oyster` missing in the provider's `mtx/sidecar`. |
| Handler never fires locally | The provider's `before(...)` wiring isn't in the pulled model; re-provide it in _srv/server.js_ (see [Business Logic Extensibility](business-logic#test-locally)). |
| Handler silently skipped for the whole tenant | An **unhandled runtime error** blocks the extension (`isBlockedCode`); see [Quarantine](#quarantine). Fix the handler and re-push. Use `req.reject`/`req.error`, never `throw`. |
| `422 … not permitted` mentioning `@extensible.code` | Extensions may not carry `@extensible.code` themselves — it's a provider-only annotation. Remove it from the extension model. |
| Breakpoints don't bind / debugger won't stop | You're on the `wasm` engine (a multitenant app, or `sandbox: wasm`). Breakpoints only work in the single-tenant `mocked` engine; see [Debugging and `console`](#debugging). |
