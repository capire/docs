---
description: >
  This guide explains how SaaS providers open pre-defined extension points in their business logic, and how subscribers ship sandboxed handler code against them.
---

# Business Logic Extensibility

[[toc]]

## Introduction

[Model extensibility](customization) lets subscribers reshape a SaaS app's **data** by adding fields, entities, and annotations declaratively. This guide covers the complementary case: extending a SaaS app's **behavior**. A provider declares **pre-defined extension points** in its business logic, and subscribers implement them with their own JavaScript handlers, which run **sandboxed** on the tenant via the `@sap/cds-oyster` plugin.

In this guide, you will learn the following:

- How to declare a pre-defined extension point as a **SaaS provider**.
- How to implement and push a handler for it as an **extension developer**.

::: tip Model and code extensibility compose
An extension project can carry model extensions *and* handler code at the same time. This guide focuses on the code part; see [Extending SaaS Applications](customization) for the model part and the shared project setup.
:::

## Security and Safe Extension Design {#security}

CDS-Oyster combines three protections:

- **WASM is the security boundary.** CDS-Oyster offers an API familiar to CAP developers while keeping extension code isolated from the application runtime.
- **Application access goes through callbacks.** The application runtime validates callback requests before processing them. The sandbox shares no memory or request objects with the host.
- **Closed by default.** Use `@extensible.code` annotations to control where code extensions are allowed.

[Learn more about the sandbox's Security Model.](code-extension#security){.learn-more}

### Use a Dedicated Extension Service {#safe-extension-service}

The generally available pattern is **pre-defined extension points in a dedicated service**:

- **Keep everything closed by default.** Open only the hooks and read-only projections an extension needs.
- **Restrict model additions.** A permissive [extension allowlist](customization#restrictions) can let subscribers add projections that expose data beyond your intended boundary.
- **Keep writes under provider control.** Supply narrowly scoped helper actions with `@extensible.code: false`. Handlers can call these actions but cannot replace their implementation.

### Understand the Operational Boundary {#operational-boundary}

Isolation does not prevent an extension from damaging its own tenant's data or disrupting its business processes. Conflicting handler rules can create a **logical application deadlock**: an entity becomes uneditable because every attempted change is rejected.

You own these effects and the resulting support burden. Opening regular services to CRUD and action handlers goes beyond the pattern above. Review the [advanced guide's risks and responsibilities](business-logic-advanced#risks) before doing so.

## Keep Extension Contracts Stable {#contracts}

Every extension point you expose is a long-term API contract. The same applies to entities opened for CRUD handlers, actions implemented by extensions, and helper actions or projections that handlers use. Customers may depend on these contracts for many years.

Design provider upgrades so existing, deployed extensions keep working. Customers should not have to follow every provider release note, rewrite their business logic, and upload it again after a routine upgrade. Publishing a breaking change in release notes does not preserve the contract.

- **Preserve names and data shapes.** Keep service, entity, field, and operation names stable, along with parameter types and return values. Adding a required parameter can break existing handlers.
- **Preserve documented behavior.** Invocation points, validation rules, transaction behavior, and the meaning of inputs and results are part of the contract too. A handler can still compile while its business behavior changes.
- **Prefer compatible additions.** If an incompatible change is necessary, introduce a new extension point or API version and keep the existing one working while customers migrate.
- **Test upgrades with existing extensions.** Include representative deployed handlers in upgrade checks without modifying or re-uploading them.

A small, dedicated extension service limits both the access you grant and the contract you must maintain.

## Prerequisites {#prerequisites}

This guide continues with the **XTravels** sample (`github.com/capire/xtravels`) from the [model-extensibility guide](customization). Work through that guide's [SaaS Provider walkthrough](customization#prep-as-provider) first, up to and including [Provide Reference Logic for Local Runs](customization#reference-wiring): it creates an extension project template and runs it locally, with the base model, test data, and reference wiring that a standalone `cds watch` needs. You can skip its guide-publishing and deployment steps.

One addition is specific to code extensibility: the `@sap/cds-oyster` plugin, added in the next step. The SaaS provider runs a multitenant application. The extension developer can also test handlers in a standalone local project.

For Oyster 1.0 on Node.js, use `@sap/cds` 10 or later and `@sap/cds-mtxs` 4.1 or later in the application and sidecar. Keep their versions compatible. MTX 4.1 includes protected-namespace and security-annotation validation required by this setup.

## As a SaaS Provider {#provider}

As a provider, you decide *where* extension code may run: you declare the extension points and call them from your own logic. Everything else stays closed.

### 1. Enable Code Extensibility

Add the `@sap/cds-oyster` plugin to **both** your application and its MTX sidecar. The sidecar processes `cds push` requests, while the app runs the deployed handlers:

#### Base Application

::: code-group

```sh [Node.js]
npm add @sap/cds-oyster
```
```xml [Java (srv/pom.xml)]
<dependency>
  <groupId>com.sap.cds</groupId>
  <artifactId>cds-feature-code-extensions</artifactId>
  <scope>runtime</scope>
</dependency>
```
```yaml [Java (srv/main/resources/application.yaml)]
cds:
  code-extensions:
    enabled: true
```
:::

#### Sidecar

::: code-group
```json [mtx/sidecar/package.json]
{
  "dependencies": {
    "@sap/cds-oyster": "^1.0.0"
  }
}
```
:::

::: details Never run `npm` inside `mtx/sidecar`
`mtx/sidecar` is **not** a member of the samples npm workspace, so running `npm install` or `npm add` inside it creates a nested `mtx/sidecar/node_modules` with its **own second copy of `@sap/cds`**. 

Having two `@sap/cds` instances breaks the sidecar (its model-provider calls start failing). So **add the dependency to `mtx/sidecar/package.json` by hand** (as instructed) to keep `mtx/sidecar` free of its own `node_modules`. 

The base app's `npm add @sap/cds-oyster` already hoisted `@sap/cds-oyster` to the workspace root, and the sidecar resolves its dependencies from that parent. 
:::


The plugin configures the **sandbox runtime** through `cds.requires.code-extensibility`. It uses **mocked** execution for standalone local development and **wasm** for multitenant execution. The `TravelExtensionService` declared in the next step is the service exposed in the application model.

To inspect the runtime configuration, run this in `samples/xtravels` with the same profile as the host:

```sh
cds env get requires.code-extensibility --profile with-mtx
```

The output includes `sandbox: "wasm"`. See [The Sandbox](#sandbox) for the engine behavior.

::: details Don't hand-configure the default case
The plugin auto-registers `cds.requires.code-extensibility` for you. Adding your own `"code-extensibility": true` block **overrides** that registration and discards the profile-aware defaults. Only add a block to *customize* limits (see [Configuration](code-extension#config)).
:::

### 2. Declare a Pre-defined Extension Point {#extension-point}

An extension point is an **action on a dedicated service** annotated with `@extensible.code`. That service is the *fence*: everything reachable from it is available to tenant handlers, and nothing else is.

Add a new file _srv/extension-service.cds_:

::: code-group

```cds [srv/extension-service.cds]
using { sap.capire.travels as our } from '../db/schema';

@extensible.code
service TravelExtensionService {

  // Extension point: called before a travel goes from Open to InReview.
  // Declared without an implementation, unimplemented calls are silent no-ops.
  action validateReview(travelID: Integer, user: String, timestamp: String);

  // Read-only projections handlers may query via `this.entities`.
  @readonly @extensible.code: false
  entity Travels  as projection on our.Travels;
  @readonly @extensible.code: false
  entity Bookings as projection on our.Bookings;
}
```

:::

- `@extensible.code` opens the **whole** service for code extensions. An unimplemented action on it is a **silent no-op** (HTTP 204) until a tenant deploys a handler, so your app runs unchanged out of the box. The projections use `@extensible.code: false` to prevent tenant handlers on them while keeping them available for queries.
- The action's parameters are the handler's only input. The sandbox does **not** expose `req.user`, so pass the acting identity (and anything else) explicitly as parameters, here `user` and `timestamp`.
- The `@readonly` projections define the data fence: handlers can read `Travels` and `Bookings`, nothing more.

### 3. Call the Extension Point {#wire}

Declaring the point isn't enough; your logic has to **call** it. In XTravels we add a `submitForReview` action that moves a travel from `Open` to `InReview` and gates the review lifecycle: a travel can only be accepted or rejected *after* it has been submitted. We call `validateReview` before the transition, so a tenant handler can veto it with `req.reject(...)`.

Add the action and wire it into the status flow, where `submitForReview` opens the review and `acceptTravel`/`rejectTravel` now transition **from `InReview`**:

::: code-group

```cds{3} [srv/travel-service/service.cds]
entity Travels as projection on our.Travels actions {
  action deductDiscount( percent: Percentage not null ) returns Travels;
  action submitForReview();
  action acceptTravel();
  action rejectTravel();
  action reopenTravel();
}
```

```cds{3-5} [srv/travel-service/flows.cds]
annotate TravelService.Travels with @flow.status: Status actions {
  deductDiscount  @from: [ #Open ];
  submitForReview @from: [ #Open ]                @to: #InReview;
  acceptTravel    @from: [ #InReview ]            @to: #Accepted;
  rejectTravel    @from: [ #InReview ]            @to: #Rejected;
  reopenTravel    @from: [ #Rejected, #Accepted ] @to: #Open;
}
```

:::

Grant the new action to the reviewer by adding it to the existing rule in `srv/travel-service/access-control.cds`:

::: code-group

```cds{5} [srv/travel-service/access-control.cds]
using { TravelService.Travels } from './service';

annotate Travels with @(restrict: [
  { grant: 'READ', to: 'authenticated-user' },
  { grant: ['submitForReview','rejectTravel','acceptTravel','deductDiscount'], to: 'reviewer' },
  { grant: ['*'], to: 'processor' },
  { grant: ['*'], to: 'admin' }
]);
```

:::

For local tests, assign `alice` as a business reviewer in the test tenant `t1-ext`. Merge this user into `samples/xtravels/package.json`, keeping `bob` and any other users:

::: code-group

```json [samples/xtravels/package.json]
{
  "cds": {
    "requires": {
      "auth": {
        "users": {
          "alice": {
            "tenant": "t1-ext",
            "roles": ["reviewer"]
          }
        }
      }
    }
  }
}
```

:::

`alice` tests business actions. `bob` pulls and pushes extensions. On SAP BTP, assign the corresponding business role to a user of the subscriber tenant.

Then wire the call in your service implementation. Connect to the extension service and invoke it in a `before` handler, and call the new method from `init()` so it registers. If no tenant handler is deployed, the call is a silent no-op and the transition proceeds:

::: code-group

```js [srv/travel-service/service.js]
async init() {
  // … your existing wiring …
  await this.extension_points()
  return super.init()
}

async extension_points() {
  const ext = await cds.connect.to('TravelExtensionService')
  const { Travels } = this.entities
  const { submitForReview } = Travels.actions

  this.before(submitForReview, Travels, async req => {
    await ext.validateReview({
      travelID:  req.params[0].ID,
      user:      req.user.id,
      timestamp: req.timestamp?.toISOString()
    })
  })
}
```
```java [srv/handlers/SubmitForReviewHandler.java]
@Component
@ServiceName(TravelService_.CDS_NAME)
class SubmitForReviewHandler implements EventHandler {

  private final TravelExtensionService extension;
  private final UserInfo user;

  SubmitForReviewHandler(TravelExtensionService extension, UserInfo user) {
    this.extension = extension;
    this.user = user;
  }

  @Before
  void beforeSubmitForReview_callExtension(
      TravelsSubmitForReviewContext i, TravelService service, Travels_ ref) {
    Travels travel = service.run(Select.from(ref).columns(t -> t.ID())).single();
    extension.validateReview(travel.getId(), user.getName(), Instant.now().toString());
  }
}
```
:::

::: tip Provider decides the contract, tenant decides the policy
`validateReview` gets called on every `submitForReview`. Whether it passes, rejects, or does nothing is entirely up to the tenant's handler. That's the whole point of a pre-defined extension point: you fix *when* and *with what data* it runs; the subscriber fills in *what happens*.
:::

## As an Extension Developer {#developer}

You'll implement `validateReview` with a policy of your own: reject any travel whose total price exceeds a limit.

### 1. Start from the Template

Extension code lives in a standard extension project. If you completed the [provider walkthrough](customization#prep-as-provider) in the prerequisites, you already have the template, with its base model pulled. If not, set it up now.

Prepare the extension project with the provider's updated model:

1. Follow [Refresh After Provider Changes](customization#refresh-provider-model) to restart the sidecar, upgrade both existing local tenants, and restart the host. This applies to all provider-model changes, including the schema added by `@sap/cds-oyster`. Then, from `samples/xtravels`, return to the extension project, add the sandbox plugin, and refresh the base model:

    ```sh
    cd ../../xtravels-ext
    npm add @sap/cds-oyster
    cds pull --from http://localhost:4005 -u bob: -s t1-ext
    ```

2. Make sure a local _.cds_ file imports the base model, so the toolchain can resolve it. Even an otherwise-empty file will do:

    ::: code-group

    ```cds [srv/extension.cds]
    using { TravelExtensionService } from '@capire/xtravels';
    ```

    :::


3. The handler and local reference file below use **CommonJS**. Remove `"type": "module"` from `xtravels-ext/package.json`, and replace the ES-module `srv/server.js` from the model-extensibility template with the CommonJS example in [Test-Drive Locally](#test-locally).

4. Set up model-based code completion in `xtravels-ext`:

    ```sh
    cds add typer
    npm install
    npx cds-typer "*" --outputDirectory @cds-models
    ```

    `cds add typer` adds `@cap-js/cds-typer`, the `#cds-models/*` import mapping, and the editor configuration. The last command generates the types under `@cds-models/`. Run that command again after each `cds pull` or change to your extension's CDS model. Providers can include this setup in their code-extension templates.

### 2. Generate the Handler Stub

Run this in `xtravels-ext` after installing `@sap/cds-oyster` and pulling the updated model. The plugin registers the `ext-handler` generator, which creates stubs for matching operations in the loaded model:

```sh
cds add ext-handler --filter validateReview
```

This writes _srv/TravelExtensionService/#on-validateReview.js_. The leading `#` marks it an **inactive** stub; remove it to activate the handler.

The stub is **typed**, not empty. It ships with a JSDoc header that wires the handler into the model's generated types:

::: code-group

```js [srv/TravelExtensionService/#on-validateReview.js]
/// <reference types="@sap/cds-oyster/sandbox-globals" />
/**
 * @param {import('@sap/cds-oyster').OysterReq<import('#cds-models/TravelExtensionService')['validateReview']['__parameters']>} req
 * @this {import('@sap/cds-oyster').OysterThis<import('#cds-models/TravelExtensionService')>}
 */
module.exports = async function (req) {
  // TODO: implement the handler, then remove the leading '#' from the filename
}
```

:::

The header connects the handler to the types generated during [project preparation](#developer). It narrows `req` to the sandbox request surface and types `req.data` from the action parameters. Completion for `this.entities` and the CRUD methods is scoped to the extension service. The triple-slash reference adds the sandbox globals (`SELECT`, `cql`, `utils`). Open the stub in your editor and check completion for `req.data.travelID`, `this.entities.Travels`, and `SELECT`.

::: tip Scope the generation
Without `--filter`, `cds add ext-handler` generates stubs for *every* entity and action in the whole base model, including services that aren't `@extensible.code`. Those won't push. Filter to the extension point you're implementing, or delete the extras.
:::

### 3. Write the Handler

The file name encodes the binding: `srv/<Service>/on-<action>.js` for an unbound action. Keep the stub's reference and JSDoc header, replace its function body, and remove the leading `#` from the filename. The complete handler reads the travel through the fenced projection and rejects it when its price exceeds the limit:

::: code-group

```js [srv/TravelExtensionService/on-validateReview.js]
/// <reference types="@sap/cds-oyster/sandbox-globals" />
/**
 * @param {import('@sap/cds-oyster').OysterReq<import('#cds-models/TravelExtensionService')['validateReview']['__parameters']>} req
 * @this {import('@sap/cds-oyster').OysterThis<import('#cds-models/TravelExtensionService')>}
 */
module.exports = async function validateReview(req) {
  const { travelID } = req.data
  const { Travels } = this.entities

  const travel = await SELECT.one.from(Travels).where({ ID: travelID })
  if (travel?.TotalPrice > 10000) {
    req.reject(409, `Total price ${travel.TotalPrice} exceeds the 10000 policy limit, cannot submit for review.`)
  }
}
```

:::

`req.data` holds a copy of the action parameters. `this.entities` exposes the current service's entities. See [the sandbox API](code-extension#api) and [query rules](code-extension#queries) for details.

### 4. Test-Drive Locally {#test-locally}

Run the extension standalone with `cds watch`. Under the `development` profile the handler runs in the **mocked** sandbox.

The base model pulled in [step one](#developer) contains the services, actions, and status-flow annotations, but the provider's JavaScript wiring stays with the provider. Reproduce that wiring locally so `submitForReview` calls your `validateReview` handler before changing the status.

Replace the template's `srv/server.js` with this CommonJS reference file. It retains local key generation and adds the extension-point call. CAP handles the annotated status transitions from the pulled model:

::: code-group

```js [srv/server.js]
// Reference wiring for standalone local tests.
const cds = require('@sap/cds')

cds.once('served', async () => {
  const { TravelService } = cds.services
  const { Travels } = TravelService.entities
  const ext = await cds.connect.to('TravelExtensionService')

  const nextTravelId = async () => {
    const [active, draft] = await Promise.all([
      SELECT.one.from(Travels).columns('max(ID) as maxID'),
      SELECT.one.from(Travels.drafts).columns('max(ID) as maxID'),
    ])
    return Math.max(active?.maxID ?? 0, draft?.maxID ?? 0) + 1
  }
  TravelService.before('CREATE', Travels, async req => {
    req.data.ID ??= await nextTravelId()
  })
  TravelService.before('NEW', Travels.drafts, async req => {
    req.data.ID ??= await nextTravelId()
  })

  TravelService.before('submitForReview', Travels, async req => {
    await ext.validateReview({
      travelID: req.params[0].ID,
      user: req.user.id,
      timestamp: req.timestamp?.toISOString(),
    })
  })

  // Keep the unrelated discount action clickable in local previews.
  TravelService.on('deductDiscount', Travels, req => req.data ?? {})
})

module.exports = cds.server
```

:::

Keep this file directly under `srv/`. It runs as local application wiring. The sandbox executes handlers in service-named folders such as `srv/TravelExtensionService/`. The deployed provider already contains the real wiring.

Merge the same `alice` test user into `xtravels-ext/package.json` so standalone business requests use the reviewer role:

::: code-group

```json [xtravels-ext/package.json]
{
  "cds": {
    "requires": {
      "auth": {
        "users": {
          "alice": {
            "tenant": "t1-ext",
            "roles": ["reviewer"]
          }
        }
      }
    }
  }
}
```

:::

After completing the pull and tenant preparation, stop the host and sidecar in their terminals. In `xtravels-ext`, inspect the standalone runtime configuration and start the extension:

```sh
cds env get requires.code-extensibility
cds watch
```

The configuration shows `sandbox: "mocked"`. Use the copied sample Travels data for the following checks: travel `159` has total price `48264`, above the `10000` limit, and travel `723` has total price `162`, below it.

In another terminal, call the bound action on each **active** travel as `alice`:

```sh
curl -i -u alice: -X POST \
  'http://localhost:4006/odata/v4/travel/Travels(ID=159,IsActiveEntity=true)/TravelService.submitForReview' \
  -H 'Content-Type: application/json' -d '{}'

curl -i -u alice: -X POST \
  'http://localhost:4006/odata/v4/travel/Travels(ID=723,IsActiveEntity=true)/TravelService.submitForReview' \
  -H 'Content-Type: application/json' -d '{}'

curl -u alice: \
  'http://localhost:4006/odata/v4/travel/Travels(ID=723,IsActiveEntity=true)?$select=ID,Status_code'
```

The first call returns **409** with your policy message and leaves the travel `Open`. The second returns **204**. The final read shows `Status_code: "P"` (`InReview`). The sample UI has no `submitForReview` button, so these requests provide the action test. You can send the same requests from a REST client.

Because the mocked sandbox runs your handler **in-process**, you can debug it like ordinary code. Start with `cds watch --debug` (or `--inspect-brk` to break on the first line), then set breakpoints in your handler file to inspect `req`, `req.data` and `this.entities`. WASM runs isolated, so breakpoints do not bind there. In standalone local development, `console.log` works under `cds watch --profile wasm`. Static push checks reject console references, and the Node.js host rejects WASM console callbacks in production. Use `req.info` or `req.warn` for deployed diagnostics. See [Debugging and `console`](code-extension#debugging).

### 5. Verify Against the Production Sandbox {#verify-wasm}

The mocked sandbox is permissive; production uses **wasm**, which enforces the real restrictions. Stop the standalone server, then restart it under wasm before pushing:

```sh
cds watch --profile wasm
```

Repeat the action requests from [Test-Drive Locally](#test-locally). The standalone in-memory database reloads the sample rows on restart, so both travels start `Open` again. Confirm the same **409** and **204** outcomes. This checks runtime isolation. The later push also checks the [Forbidden Constructs](code-extension#forbidden).

### 6. Push to the Tenant {#push}

Stop the standalone server and restart the sidecar and host using the [local setup](customization#prepare-an-extension-tenant). From `xtravels-ext`, activate the extension on `t1-ext` as `bob`, the extension developer:

```sh
cds push --to http://localhost:4005 -u bob:
```

The archive contains the extension model and the handler under _srv/TravelExtensionService/_. It can also include _srv/server.js_, but Oyster activates handlers from service-named folders. The local reference file is not executed on the tenant.

::: warning Sidecar needs the plugin too
If `cds push` fails to process the handler, confirm `@sap/cds-oyster` is installed in the provider's **`mtx/sidecar`**, not only the app; see [step 1](#provider).
:::

::: warning Upgrade tenants subscribed before code extensibility was enabled
Adding `@sap/cds-oyster` extends the MTX `Extensions` table with new columns. Tenants subscribed before you enabled code extensibility keep the old schema, and the push fails with `table cds_xt_Extensions has no column named cdsOysterVersion`. Follow [Refresh After Provider Changes](customization#refresh-provider-model) to restart the sidecar before upgrading those tenants. A restart alone does not upgrade existing subscribers.
:::

Verify the activated handler against the **multitenant host** as `alice`, the reviewer you assigned to `t1-ext`. The host uses the provider's own wiring, so this also checks that the handler works without the local reference file:

```sh
curl -i -u alice: -X POST \
  'http://localhost:4114/odata/v4/travel/Travels(ID=159,IsActiveEntity=true)/TravelService.submitForReview' \
  -H 'Content-Type: application/json' -d '{}'

curl -i -u alice: -X POST \
  'http://localhost:4114/odata/v4/travel/Travels(ID=723,IsActiveEntity=true)/TravelService.submitForReview' \
  -H 'Content-Type: application/json' -d '{}'

curl -u alice: \
  'http://localhost:4114/odata/v4/travel/Travels(ID=723,IsActiveEntity=true)?$select=ID,Status_code'
```

Expect **409** for travel `159`, **204** for travel `723`, and `Status_code: "P"` on the final read. `bob` holds the extension-developer role. Use the business reviewer for these action requests.

## The Sandbox {#sandbox}

Extension handlers run **sandboxed** on the tenant. Two engines exist: **mocked** in-process for local `cds watch`, and **wasm** in production and under `cds watch --profile wasm`. Every multitenant setup uses `wasm`, so a [`--profile wasm` run](#verify-wasm) before pushing exercises the isolated engine. Both Node.js adapters check queries, service-member names and request-data write-back. Push adds supplementary static source checks, which do not detect every dynamically assembled construct. See [the security model](code-extension#security).

CAP Java always executes extension handlers in the sandbox.

The [Code Extension Reference](code-extension) documents the sandbox in full: [engines](code-extension#sandbox), [configuration](code-extension#config), the [handler-file layout](code-extension#files) and [sandbox API](code-extension#api), [query rules](code-extension#queries), [forbidden constructs](code-extension#forbidden), [quarantine](code-extension#quarantine), and [troubleshooting](code-extension#troubleshooting).

## Best Practices for Extension Developers {#best-practices}

- **Keep handlers small and focused**: one file, one job. Complex logic is hard to diagnose when a runtime error blocks the extension.
- **Push work down to the database**: filter and scope with `where` clauses and aggregates rather than looping in JavaScript.
- **Signal outcomes with `req.reject` / `req.error`, never `throw`**: an unhandled throw blocks the extension for the whole tenant until you re-push.
- **Test in the mocked sandbox, then verify with `cds watch --profile wasm`** before pushing. The WASM run exercises the isolated engine and its host callbacks. Push adds supplementary static checks. Keep console diagnostics local and use `req.info` or `req.warn` for deployed handlers.

## Best Practices for Subscribers {#subscriber-best-practices}

A code extension runs tenant-supplied JavaScript on the live application, so the subscriber's organization should treat activating one as a governed step, not a developer convenience. Two practices matter most:

- **Separate authoring from deployment (four eyes).** Writing a handler needs no special authorization: it is just local JavaScript. Activating one does: the `cds push` that deploys an extension to a tenant requires the `cds.ExtensionDeveloper` role. Keep that role, and the push itself, with a **designated deployer** who is not the handler's author, so a second person reviews potentially unsafe logic before it reaches a tenant. This principle applies to every extension and is **essential for code extensions**, where a handler can read and reshape live tenant data.
- **Never activate a code extension straight to production.** Push it to a **test tenant** first (the `t1-ext` setup in [Customizing SaaS Solutions](customization#prepare-an-extension-tenant)), validate the behavior against representative data there, and only then promote the reviewed extension to the production tenant. The isolated `wasm` engine and the [service fence](code-extension#security) contain what a handler *can* reach; they do not tell you whether its logic is correct for your data.

## Best Practices for Application Providers {#provider-best-practices}

- **Monitor for quarantined extensions; subscribers aren't notified.** An *unhandled* runtime error in a handler (as opposed to a deliberate `req.reject`/`req.error`) **quarantines** it tenant-wide until the next successful push, and nothing notifies the subscriber. Make it an operations task to watch `cds.xt.Extensions` for blocked extensions and reach out to the extension developer to fix and re-push. See [Quarantine](code-extension#quarantine).
- **Keep code extensibility narrow.** Use a service-level `@extensible.code` annotation only on a dedicated extension service. Close its read-only projections and provider-implemented helper actions to tenant handlers with `@extensible.code: false`. This annotation controls handler implementations, not data visibility: omit sensitive entities and fields from the service model.
- **Pass identity and timestamps explicitly.** The sandbox does not expose `req.user`. Pass required identity or tenant information as action parameters, as `validateReview` does with `user` and `timestamp`. The request locale is available as `req.locale`. These parameters do not change the identity or tenant used for CAP authorization.
- **Expose the minimum data surface.** Everything reachable from the annotated service is in scope for handlers. Expose only the projections a handler genuinely needs, mark them `@readonly` unless writes are required, and keep the fence as small as the use-case allows.
- **Keep write helpers under provider control.** Use non-extensible, provider-implemented actions for required writes rather than opening general CRUD access. Review model extension permissions alongside code permissions. See [Use a Dedicated Extension Service](#safe-extension-service).
- **Maintain the extension contract across upgrades.** Preserve existing handlers' documented inputs and behavior, and test them unchanged against new provider versions. See [Keep Extension Contracts Stable](#contracts).
- **Set sandbox limits for your workload.** Tune `maxTime`, `maxMemory`, `maxCallbacks`, `maxDepth`, and `maxResultSize` for the work handlers need to do. See [Configuration](code-extension#config) for the effective defaults and units.
- **Choose field-mutation policy explicitly.** `limitedPropChanges: true` restricts edits to extension-added fields, including in existing results. It is off by default and differs from `limitedAfterRead`. Test the policy against existing extensions before enabling it. See [Extension Fields Only](code-extension#extension-fields-only).

## Learn More

This guide covers the generally available scenario: **pre-defined extension points in a dedicated extension service**. Application developers who choose to explore CRUD handlers on regular services, after-READ enrichment, or cross-record validation must also take responsibility for the broader access, operational risks, and customer support. See [Opening Regular Services](business-logic-advanced).
