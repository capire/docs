---
description: >
  This guide explains how subscribers of SaaS applications can extend it on the tenant level to customize it for their specific needs.
---

# Extending SaaS Applications

[[toc]]

## Introduction & Overview

CAP-based applications have built-in support for **SaaS extensions** out of the box. Extensibility allows subscribers (customers) of SaaS solutions to tailor it to their specific needs, for example, by adding specific extension fields and entities.

The overall process is depicted in the following figure:

![The graphic shows the three parts that are also discussed in this guide. Each part has its steps. The first part is one of the SaaS providers. As a SaaS provider, you need to deploy an extensible application and provide a guide that explains how to extend your application. In addition, the SaaS provider should provide a project template for extension projects. The next part is for the SaaS customer. In this role you need to setup a tenant landscape for your extension, subscribe to the application you want to extend and authorize the extension developers. The last part is for the extension developer. As such, you start an extension project, develop, and test your extension and then activate it.](assets/process_SAP_BTP.drawio.svg)

In this guide, you'll learn the following:

- How to enable extensibility as a **SaaS provider**.
- How to develop SaaS extensions as a **SaaS customer**.
<!-- TODO: In the graphic the extension developer isn't the SaaS customer -->

## Prerequisites {#prerequisites}

Before we start, you need a **CAP-based [multitenant SaaS application](../multitenancy/)** that you can modify and deploy.

The walkthrough below uses **Node.js** or **Java** as the SaaS application runtime. Pick the one that matches your host application.

Also ensure you have the latest `@sap/cds-dk` installed globally:

```sh
npm update -g @sap/cds-dk
```

::: tip Jumpstart with XTravels (Node.js)
This guide uses the **XTravels** sample (`github.com/capire/xtravels`). You don't need to read that repository's own readme to follow along: just run the following setup steps. Unlike a single-package app such as _bookshop_, XTravels is a **modular application** composed from several reuse packages: `@capire/xflights` (flights master data), `@capire/s4` (business partners), and `@capire/common` (shared currencies and regions). It's therefore set up as a local **npm workspace** so those cross-package dependencies resolve via symlinks.

Clone the sample and its reuse packages into a workspace, then install:

```sh
mkdir -p cap/samples && cd cap/samples
echo '{"workspaces":["*","*/apis/*"]}' > package.json
git clone https://github.com/capire/xtravels
git clone https://github.com/capire/xflights
git clone https://github.com/capire/common
git clone https://github.com/capire/s4
npm install
```

The workspace globs also expose the `@capire/xflights-data` API (published from `xflights/apis/data-service`) to XTravels automatically. Verify the wiring with:

```sh
npm ls @capire/xflights-data
```

Then enable multitenancy in the `xtravels` package:

```sh
cd xtravels
cds add multitenancy
```

[Learn more about this multi-repo setup, including how the reuse APIs are linked.](../integration/inner-loops){.learn-more}
:::

::: tip Jumpstart with XTravels Java
This guide also works with **[xtravels-java](https://github.com/capire/xtravels-java)**, a CAP Java version of the same travel booking application. Clone it and its reuse packages into a workspace, then install NPM and Maven dependencies:

```sh
mkdir -p cap/samples && cd cap/samples
echo '{"workspaces":["common"]}' > package.json
git clone https://github.com/capire/xtravels-java xtravels
git clone https://github.com/capire/xflights-java xflights
git clone https://github.com/capire/common
npm install
```

Install NPM dependencies for `xtravels` and its MTX sidecar:

```sh
cd xtravels && npm install && cd ..
```

Install the Maven reuse package from `xflights` into your local Maven repository:

```sh
cd xflights && mvn install && cd ..
```

Then enable multitenancy in the `xtravels` project:

```sh
cd xtravels
cds add multitenancy
npm install
mvn spotless:apply
mvn install
```

To follow this guide verbatim, rename the base app to match the Node.js sample:

```sh
npm pkg set name='@capire/xtravels' --prefix xtravels
```

This change is local to your workspace. If you later pull upstream updates to `xtravels-java`, the name in `package.json` will be reset, and you'll need to run this command again.

Whenever a `cds` command modifies Java project files, run `mvn spotless:apply` before the next `mvn` invocation to keep formatting consistent. The Spotless plugin is optional — you can remove it or replace it with your own formatter preference.

Extensibility also requires your MTX sidecar to be configured with mocked authentication. Add the following to `xtravels/mtx/sidecar/package.json`:

```json
"cds": {
  "profiles": ["mtx-sidecar", "java"],
  "requires": {
    "auth": {
      "kind": "mocked"
    }
  }
}
```

`cds add multitenancy` adds a `with-mtx` Spring profile to `xtravels/srv/src/main/resources/application.yaml`. Update its sidecar URL to include `yves` as the internal user:

```yaml
---
cds:
  multi-tenancy:
    sidecar:
      url: http://yves:@localhost:4005/ # [!code focus]
spring:
  config:
    activate:
      on-profile: with-mtx
```

`yves` is the internal user with which the application authenticates itself against the sidecar.

:::

## As a SaaS Provider { #prep-as-provider }

CAP provides intrinsic extensibility, which means all your entities and services are extensible by default.

Your SaaS app becomes the **base app** for extensions by your customers, and your data model the **base model**.

### 1. Enable Extensibility

Extensibility is enabled by running this command in your project root:

```sh
cds add extensibility
```

::: details What `cds add extensibility` automates...

1. It adds an `@sap/cds-mtxs` package dependency:

```sh
npm add @sap/cds-mtxs
```

2. It switches on <Config>cds.requires.extensibility: true</Config> in your _package.json_:

::: code-group

```json{13} [package.json]
{
  "name": "@capire/xtravels",
  "version": "1.0.1",
  "dependencies": {
    "@capire/common": "*",
    "@capire/s4": "*",
    "@capire/xflights-data": "*",
    "@sap/cds": "^10",
    "@sap/cds-mtxs": "^4"
  },
  "cds": {
    "requires": {
      "extensibility": true
    }
  }
}
```

:::

If `@sap/cds-mtxs` is newly added to your project, install the dependencies:

```sh
npm i
```

### 2. Restrict Extension Points { #restrictions }

Control which services or entities your SaaS customers are allowed to extend and to what degree they can do so. Add a dedicated namespace for subscriber-owned entities to the `allowlist` (`x_travels.ext`, for example) to let extension developers create entities and ship their initial data without requiring the provider to list each entity name.

Add the requires block to the `cds` section of the `package.json`:

::: code-group

```json{3-23} [mtx/sidecar/package.json]
{
  "cds": {
    "requires": {
      "cds.xt.ExtensibilityService": {
        "element-prefix": ["x_"],
        "extension-allowlist": [
          {
            "for": ["sap.capire.travels"],
            "kind": "entity",
            "new-fields": 2
          },
          {
            "for": ["TravelService"],
            "new-entities": 2
          },
          {
            "for": ["x_travels.ext"],
            "kind": "entity",
            "new-fields": 0
          }
        ]
      }
    }
  }
}
```

:::

Looking at the configuration, it enforces the following restrictions:

- All new elements have to start with `x_` → to avoid naming conflicts.
- Only entities in namespace `sap.capire.travels` can be extended, with a maximum 2 new fields allowed.
- Only the `TravelService` can be extended, with a maximum of 2 new entities allowed.
- Entities in `x_travels.ext`, including nested namespaces, can receive initial-data uploads. This namespace entry grants no additional fields through this rule.

Namespace entries match all entity names beneath that namespace. Use `x_travels.ext` as the prefix, without appending `.*`. For the matching rules, see [Restrict Entities and Fields](../multitenancy/mtxs#restrict-entities-and-fields).

::: details Explicitly restrict extensibility to the app's own model...
The provider could add any entity, and subscribers could then extend it. The rules for extending existing entities and services focus on XTravels' own `sap.capire.travels` entities and `TravelService`.

In our example, `Flights` and `Supplements` (from `@capire/xflights`) and `Customers` (from `@capire/s4`) are read-only [federated](#external-test-data) projections on external services. XTravels doesn't store that data, it replicates it from the remote systems. As there are no XTravels-owned fields in the reuse modules for a subscriber to add to, they're left out on purpose.
:::

[Learn more about extension restrictions.](../multitenancy/mtxs#extension-restrictions){.learn-more}

### 3. Provide Template Projects {#templates}

**In this section you:**
* [Create an Extension Project (Template)](#31-create-an-extension-project-template)
* [Set Up the Extension Project Locally](#local-setup)
  * [Assign an Extension Developer](#321-assign-an-extension-developer)
  * [Start the Host and Sidecar](#322-start-the-host-and-sidecar)
  * [Subscribe the Tenants](#prepare-an-extension-tenant)
  * [Pull the Base Model](#pull-base)
* [Provide Extension Examples](#33-provide-extension-examples)

To jumpstart your customers with extension projects, it's beneficial to provide a template project. Including this template with your application and making it available as a downloadable archive not only simplifies their work but also enhances their experience.

A good template **starts clean, runs immediately, and documents intent**: after cloning it, the extension developer's first two commands should be `npm install` and `cds watch` without the need to pull a base model or login to the tenant host.

#### Preferred Project Layout {#template-layout}

The template we build in the following steps has this structure:

```zsh
xtravels-ext/
├── app/
│   ├── extensions.cds       # your extensions (fields, entities)
│   └── fiori.cds            # UI annotations
├── srv/
│   └── server.js            # optional: plumbing and initial logic for local test-drives
├── db/
│   └── data/                # (real) initial data that ships with the extension
│       └── x_travels.ext-x_CostCenters.csv
├── test/
│   └── data/                # test data for local test-drives (dev only)
│       ├── sap.capire.travels-Travels.csv
│       ├── sap.common-Currencies.csv
│       └── …                # one CSV per entity (see Add Test Data)
├── .base/                   # optional: pre-filled base model (replaces cds pull)
├── package.json             # extends "@capire/xtravels"
└── readme.md                # getting-started guide for extension developers
```

::: tip Keep it simple
Put all your model content into `./app`. `cds add extension` trims the scaffold to a model-only layout (no `./db` by default); add `./db/data` only to ship **configuration data** such as code lists (see [Add Data](#add-data)). Keep `./srv` only for the optional [reference logic](#reference-wiring) that makes local test-drives behave like the deployed app.
:::

Declare new entities in the dedicated extension namespace agreed with the provider, `x_travels.ext` in this walkthrough. Keep this convention in your template and its readme.

#### 3.1 Create an Extension Project (Template)

::: warning Create the extension project outside the base app's workspace
Create `xtravels-ext` next to `samples/`, not inside it. An extension project is its own workspace root and the extension project maps `@capire/xtravels` to the base model in `.base`. If it sat inside the `samples` workspace, `@capire/xtravels` would instead resolve to the base-app **sources**, and the extension wouldn't compile.
:::

Extension projects are standard CAP projects extending the SaaS application. Create one for your SaaS app following these steps:

1. Create a new CAP project and add the extension facet (`xtravels-ext` in our walkthrough):

   ```sh
   cd ../..   # leave the samples workspace, back to the cap/ folder
   cds init xtravels-ext --nodejs
   cd xtravels-ext
   cds add extension
   code . # open in VS Code
   ```

   `cds add extension` scaffolds the extension project structure: it adds `extends` and `workspaces: [ ".base" ]` to your _package.json_ and prepares the `.base/` folder to hold the pulled base model.

2. `cds add extension` writes `@capire/bookshop` as a placeholder in `xtravels-ext/package.json`. Change `extends` to `@capire/xtravels` and check the settings below. This is a partial configuration: merge it into the generated file, keeping the other dependencies and settings:

    ::: code-group

    ```json{3} [xtravels-ext/package.json]
    {
      "name": "xtravels-ext",
      "extends": "@capire/xtravels",
      "type": "module",
      "workspaces": [ ".base" ],
      "optionalDependencies": {
        "@cap-js/sqlite": "^3"
      },
      "cds": {
        "server": { "port": 4006 }
      }
    }
    ```

    :::

    ::: info Leave `.base/package.json` unchanged
    The generated `.base/package.json` has `{ "name": "@capire/bookshop" }`. Leave it unchanged. The later section, [Pull the Base Model](#pull-base) replaces it with `@capire/xtravels`.
    :::

::: details Extension project settings

The scaffold may already contain these settings. Check them before continuing so the walkthrough works with your generated project.

- `name` identifies the extension within a SaaS subscription. Extension developers can choose the value freely.
- `extends` is the name by which the extension model refers to the base model. `cds add extension` writes a placeholder here, change it to your SaaS app (`@capire/xtravels`). It must be a valid npm package name as it's used by `cds pull` as a package name for the base model. It doesn't have to be a unique name, nor does it have to exist in a package registry like npmjs, as it's only used locally.
- `workspaces` (added by `cds add extension`) is a list of folders including the one where the base model is stored. Use `cds pull` to sync this property when needed.
- `type: module` matches the ES-module reference wiring used in this guide.
- `@cap-js/sqlite` provides the in-memory database for local `cds watch`. Keep it in `optionalDependencies` for extension packaging compatibility. If it appears under `dependencies` or `devDependencies`, move it to `optionalDependencies`, preserving its version. Local `test/data` is excluded from tenant activation independently of this dependency setting.
- Set `cds.server.port` to `4006` so `cds watch` uses the URLs shown in this guide without a `--port` option.

:::

::: details Uniqueness of base-model name…

You use the `extends` property as the name of the base model in your extension project. Currently, it's not an issue if the base model name isn't unique. However, to prevent potential conflicts, we recommend using a unique name for the base model.

:::

#### 3.2 Set Up the Extension Project Locally {#local-setup}

You need the host and sidecar to pull/refresh the model and to push an extension. Extensions need the base model, otherwise `using … from '@capire/xtravels'` statements won't resolve. To run the extension **standalone**, start the SaaS app and its sidecar, prepare the tenants, and then [pull the base model](#pull-base).

##### 3.2.1 Assign an Extension Developer

Assign an **extension developer** for the test tenant. With mocked auth, add user `bob` for `t1-ext` in the SaaS app's `samples/xtravels/package.json`:
::: code-group

```json{3-12} [samples/xtravels/package.json]
{
  "cds": {
    "requires": {
      "auth": {
        "users": {
          "bob": {
            "tenant": "t1-ext",
            "roles": ["cds.ExtensionDeveloper"]
          }
        }
      }
    }
  }
}
```

:::

The `cds.ExtensionDeveloper` role is what authorizes `cds pull` and `cds push`. Learn more about it, and the other MTX roles, in [Technical Roles](../multitenancy/mtxs#roles).{.learn-more}

The MTX sidecar reads mock users from this base app configuration, so this setting authorizes `bob` to pull and push against the sidecar.

##### 3.2.2 Start the Host and Sidecar

Use three terminals for this setup: one for the sidecar, one for the host, and one for commands in the extension project.

  1. Start the MTX sidecar. In your first terminal, from `xtravels-ext`:

  ::: code-group
  ```sh [Node.js]
  cd ../samples/xtravels/mtx/sidecar
  cds watch
  ```
  ```sh [Java]
  cd ../samples/xtravels
  cds watch mtx/sidecar
  ```
  :::

  The sidecar serves the subscription, deployment, and extensibility endpoints on **:4005**. Leave it running.

  2. After the sidecar is up, start the XTravels host. Open a second terminal in `xtravels-ext`:

  ::: code-group

  ```sh [Node.js]
  cd ../samples/xtravels
  cds watch --with-mtx
  ```

  ```sh [Java]
  cd ../samples/xtravels
  mvn cds:watch -Dspring-boot.run.profiles=with-mtx
  ```

  :::

  ::: tip Java: skip initial load
  If your app performs an initial data load at startup (e.g. via `ApplicationLifecycleService`), it will fail in `with-mtx` mode because no tenant context is available yet. Add `skip-initial-load=true` to your `application.yaml` under the `with-mtx` profile as a workaround:

  ```yaml [application.yaml]
  ---
  spring:
    config.activate.on-profile: with-mtx
  skip-initial-load: true
  ```
  :::

  The host serves the SaaS app on **:4114** (Node.js) or **:8080** (Java).

  3. Prepare and run the extension. Open a third terminal in `xtravels-ext`. Use it for the subscription, pull, and install commands below, and later for standalone `cds watch`.

##### 3.2.3 Subscribe the Tenants {#prepare-an-extension-tenant}

You work with two tenants: a **production tenant** `t1` and a dedicated **test tenant** `t1-ext`, where you validate an extension before activating it to production. In your local setup, simulate both subscriptions through the sidecar using the [mock user](../../node.js/authentication#mock-users) `yves`:

```sh
cds subscribe t1 --to http://localhost:4005 -u yves:
cds subscribe t1-ext --to http://localhost:4005 -u yves:
```

::: info The Mock User `yves`
`yves` is a predefined mock user that simulates a technical caller. Its `internal-user` pseudo-role authorizes tenant provisioning. You specify the target tenant in the command, so `yves` needs no tenant assignment. In production, provisioning uses authenticated platform callbacks and technical communication, as described in [Technical Roles](../multitenancy/mtxs#roles).
:::

##### Refresh After Provider Changes {#refresh-provider-model}

If you change the provider's CDS model or add a plugin that contributes to it, refresh both the running model and the existing tenant schemas. The sidecar's `cds watch` does not reload model changes outside `mtx/sidecar`, such as `db/schema.cds`. Re-subscribing against a sidecar that still holds the old model deploys the old schema again.

Stop the host and sidecar. Restart the sidecar with the command from [Local Setup](#local-setup), then upgrade both existing local tenants from `xtravels-ext`:

```sh
cds upgrade-tenant t1 --at http://localhost:4005 -u yves:
cds upgrade-tenant t1-ext --at http://localhost:4005 -u yves:
```

Restart the host, then [pull the updated base model](#pull-base). A restart alone does not upgrade existing subscriptions. Use the [DeploymentService upgrade operation](../multitenancy/mtxs#upgrade-tenant) for deployed tenants. Unsubscribe and re-subscribe only when you intend to discard a disposable local tenant and its data.

Local SQLite upgrades reload initial data and can overwrite changes to those rows. Use disposable local tenants for this walkthrough.

For first-time setup, continue with the pull below.

##### 3.2.4 Pull the Base Model {#pull-base}

In your third terminal, from `xtravels-ext`, pull the latest base model as [user `bob`](#local-setup):

```sh
cds pull --from http://localhost:4005 -u bob: -s t1-ext
```

> Run `cds help pull` to see all available options.

This downloads the base model as an npm workspace package into the `.base` folder (the folder name is taken from the `workspaces` configuration) and prepares the extension _package.json_ to reference it. Then install it so `using … from '@capire/xtravels'` resolves:

```sh
npm install
```

::: tip

`cds pull` only writes the `.base/` folder and a few `package.json` entries, it never touches your `app/`, `test/data/`, or `db/data/`, so that it doesn't overwrite the template you've built so far.

:::

::: details See what `cds pull` does…

1. Gets the base-model name from the extension _package.json_, property `extends`.

   If the previous value isn't a valid npm package name, it gets changed to `"base-model"`. In this case, `cds pull` will notify you if any existing source files need to be manually adapted.

2. It fetches the base model from the SaaS app.
3. It saves the base model in a subdirectory `.base` of the extension project.

   This includes file _.base/package.json_ describing the base model as an npm package, including a `"name"` property set to the base-model name.

4. In the extension _package.json_:

    - It configures `.base` as an npm workspace folder.
    - It sets the `extends` property to the base-model name.

:::

With the base model pulled, day-to-day development happens in the extension project alone: `cds watch` serves it on **:4006** (pinned via the project's own _package.json_, `cds.server.port: 4006`), without the host or the sidecar running. You'll do that once you've added an extension in the next steps.

::: tip An empty extension project waits for a model
If you run `cds watch` before adding any extension, you'll see `No models found … Waiting for some to arrive`. That message is expected, not an error: add an extension model first (next section), then `cds watch` serves it on :4006.
:::

#### 3.3 Provide Extension Examples

  1. Create a new file _app/extensions.cds_ and fill in this content:

<!-- TODO: "for new entities, if any" is confusing here -->
::: code-group

```cds [app/extensions.cds]
namespace x_travels.ext; // only applies to new entities defined below
using { sap.capire.travels.Travels } from '@capire/xtravels';

extend Travels with {
  x_new_field : String;
}
```

:::

  2. Create a new file _app/fiori.cds_ and fill in this content:
::: code-group

```cds [app/fiori.cds]
namespace x_travels.ext; // only applies to new entities defined below
using { TravelService, sap.capire.travels.Travels } from '@capire/xtravels';
using from './extensions';

annotate Travels:x_new_field with @title: 'New Field';
annotate TravelService.Travels with @UI.LineItem: [
  ... up to { Value: Description },
  { Value : x_new_field },
  ...
];
```

:::

The name of the _.cds_ file can be freely chosen. Yet, for the build system to work out of the box, it must be in either the `app`, `srv`, or `db` folder.

### 4. Add Content to the Template

**In this section you:**

* [Copy Test Data](#41--copy-test-data)
* [Match the columns to the pulled model.](#42-match-the-columns-to-the-pulled-model)
* [Add External & Federated Test Data](#external-test-data)
* [Ship a Pre-Filled Base Model](#template-base)
* [Make It Browsable](#template-ui)
* [Add a Readme](#46-add-a-readme)

A bare `Travels` table isn't browsable on its own: its associations point at agencies, currencies, customers, and flights that aren't loaded, so the Fiori list shows blank cells.

::: tip Provide a complete set of test data
To support [quick-turnaround tests of extensions](#test-locally) using `cds watch`, provide some test data. For our example, `test/data/sap.capire.travels-Travels.csv` will look like this:

::: code-group

```csv [test/data/sap.capire.travels-Travels.csv]
ID,Description,BeginDate,EndDate,BookingFee,Currency_code,Status_code,Agency_ID,Customer_ID
1,"Business Trip for Christine, Pierre",2026-08-04,2026-08-04,20,USD,O,070007,000608
2,Vacation,2026-08-04,2027-06-02,80,USD,O,070046,000093
```

:::

You assemble this template from the base app and its reuse modules. They live in the `samples` workspace next to your extension project, so you can copy the files straight across. They'll need some care after copying due to two factors:

**Models included in the base app**

When you use `cds pull` the model is **minified** (`@cds.minify`), external and reuse entities keep only the elements, and code lists the exposed services actually reference. Anything unused is stripped, so the pulled model can be markedly leaner than the packages the base app builds on. If a source CSV carries columns the minified model dropped, deployment fails with `table … has no column named …` and if it targets an entity that was dropped entirely, you'll get errors like `no such table`.

In our example, you'll copy xtravels' own data and code lists. Then, you'll trim the extra columns from `Currencies`.

**Models for federated entities from remote services**

Not all the data your app uses comes from its own tables. XTravels shows `Customers` and the `Flights`/`Supplements` data behind each booking which are **projections over external services**: SAP S/4HANA business partners (served by `@capire/s4`) and the flights microservice (`@capire/xflights`). In the deployed app, that data is **replicated** from those remote systems by the base app's server-side code. That code isn't part of the model, so `cds pull` doesn't deliver it, and a standalone `cds watch` starts with those tables **empty**, so the Fiori list shows blank _Customer_ and _Flight_ cells.

In our example, you'll derive the filenames to add the external **flights** and **customers** data.

#### 4.1  Copy Test Data

To make the template **browsable out of the box**, copy the base app's `.csv` files into your extension's `test/data/` folder.

  1. From the `xtravels-ext` folder:
  ```sh
  mkdir -p test/data
  ```
  2. Copy the app's own data from the base app's `db/data/`:

  ::: code-group
  ```sh [Node.js]
  cp ../samples/xtravels/db/data/sap.capire.travels-{Travels,Bookings,Bookings.Supplements,TravelAgencies,TravelStatus,TravelStatus.texts,TravelPurposes,PaymentMethods,BookingStatus,BookingStatus.texts}.csv test/data/
  ```
  ```sh [Java]
  cp ../samples/xtravels/db/data/sap.capire.travels-{Travels,Bookings,Bookings.Supplements,Passengers,TravelAgencies,TravelStatus,TravelStatus.texts}.csv test/data/
  ```
  :::

  3. Copy the reuse code lists from `@capire/common`: (Currencies is handled separately later)
  ```sh
  cp ../samples/common/db/data/sap.common-{Countries,Countries_texts,Currencies_texts}.csv test/data/
  ```

::: details Why `test/data/` and not `db/data/`...
Data under `test/data/` is loaded **only** during local `cds watch`, it stays scoped to development and is _not_ deployed when the extension is activated to a tenant. Put initial data that must ship to production under `db/data/` instead (see [Add Data](#add-data)).
:::

**Copy only the code lists you need.** The preceding commands include the code lists needed for this walkthrough. Before copying other data, make sure that its target entity is present in the pulled model to avoid deployment errors.

  ::: tip Quickly find the target entity
  Open the [pulled base model's](#pull-base) `.base/index.csn` (created by `cds pull`) to check an entity. Its `projection` or `query` shows the source that it reads from. Check for any listed aspects for the fields your CSV may contain in its `elements` and `includes`. If the definition is absent, there's no entity to load data into.
  :::

#### 4.2 Match the columns to the pulled model.

The earlier copy command leaves out `sap.common-Currencies.csv` because the source file contains extra columns that are absent from the pulled model. Create `test/data/sap.common-Currencies.csv` with these matching columns and values:

::: code-group

```csv [test/data/sap.common-Currencies.csv]
code;symbol;name;descr
EUR;€;Euro;European Euro
USD;$;US Dollar;United States Dollar
```

:::

XTravels builds on **`@capire/common`**, which adds currency fields (`numcode`, `minor`, and `exponent`) and related code lists to `@sap/cds/common` but these fields aren't used and are dropped when minified. In general, the pulled model may omit columns so always match the CSV's columns to the pulled model and remove any copied data that isn't used.

::: note
You don't need to change the other code lists (`sap.common-Currencies_texts`, `sap.common-Countries`, and `sap.common-Countries_texts`).
:::

#### 4.3 Add External & Federated Test Data {#external-test-data}


Provide demo federated data for `customers` and `Flights`/`Supplements` locally. From the `xtravels-ext` folder:

::: code-group
```sh [Node.js]
# Customers: SAP S/4HANA business partners (@capire/s4)
cp ../samples/s4/srv/external/data/API_BUSINESS_PARTNER.A_BusinessPartner{,Address}.csv test/data/

# Flights, Airlines, Airports, Supplements: the FlightsService master data (@capire/xflights-data)
cp ../samples/xflights/apis/data-service/data/sap.capire.flights.FlightsService.{Flights,Airlines,Airports,Supplements}.csv test/data/
```
```sh [Java]
# Flights, Airlines, Airports, Supplements: the xflights-java data-service API package
cp ../samples/xflights/apis/data-service/src/main/resources/cds/capire/xflights-data/data/sap.capire.flights.data.{Flights,Airlines,Airports,Supplements}.csv test/data/
```
:::

`Airlines` and `Airports` are needed so the flattened `airline`, `origin`, and `destination` names resolve, and `A_BusinessPartnerAddress` carries the customer address the UI shows.

::: details Why copy from `@capire/xflights-data`, and not `@capire/xflights`...
`@capire/xflights` is the flights **microservice**: in the deployed app,
XTravels calls it remotely and replicates its data, so XTravels doesn't
own that data.

`cds watch` returns mock data through the `@capire/xflights-data` dependency which is an **integration package** that bundles the `FlightsService` definition and sample master data CSVs. So, we copy from `xflights/apis/data-service/data/` (the integration package) and **not** from `xflights/db/data/` (the microservice's internal storage).

The same split applies to any federated service: the running service is one
thing, the sample-data package you copy from is another.
:::

::: tip How to derive the CSV's file name

The declarations for the external services exist in the base app's model, use them to find the CSV file name. A federated entity is declared as a projection on an external service's entity. 

For example, the base app's customers model:

```cds
@federated entity Customers as projection on API_BUSINESS_PARTNER.A_BusinessPartner { … }
```

Locally there's no remote and no replication, so the projection reads straight from the **source entity's own table**: `API_BUSINESS_PARTNER.A_BusinessPartner`. That fully-qualified name _is_ your CSV file name. CAP accepts either separator between namespace and entity, a dot, or a dash. Each reuse module ships this data with its package, found under the `samples` workspace next to your extension project.

:::


#### 4.4 Ship a Pre-Filled Base Model {#template-base}

Normally an extension developer has to run [`cds pull`](#pull-base) against a live tenant subscription before the project compiles, because `using … from '@capire/xtravels'` needs the base model. You can remove that first hurdle by shipping a **pre-filled `.base/`** with the template, a compiled snapshot of the base model, so `cds watch` works right after `npm install`.

- The base CSN must be structurally valid, and every service and entity your extensions reference must be present.
- You can trim it, dropping internal entities and unexposed projections keeps the template small.
- It's a snapshot: when the base model changes, developers re-run `cds pull` to refresh it.

::: tip
If you don't ship `.base/`, that's fine, developers just run [`cds pull`](#pull-base) once as the first step, as described in the following SaaS-customer walkthrough.
:::

#### 4.5 Make It Browsable {#template-ui}

For model-only extensions, the [generic Fiori preview](#test-locally) is enough to check your new fields. To use the application's own UI locally, copy its Fiori Elements shell from the `xtravels-ext` folder:

```sh
mkdir -p app/travels
cp -R ../samples/xtravels/app/travels/webapp app/travels/
```

`cds watch` serves it at `http://localhost:4006/travels/webapp/index.html`. The UI annotations are already included in the base model.

#### 4.6 Add a Readme

Include additional documentation for the extension developer in a _README.md_ file inside the template project:
::: code-group

```md [xtravels-ext/README.md]
# Getting Started

Welcome to your extension project for `@capire/xtravels`.

It contains these folders and files, following our recommended project layout:

| File or Folder | Purpose                        |
|----------------|--------------------------------|
| `app/`         | all extensions content is here |
| `test/`        | all test content is here       |
| `package.json` | project configuration          |
| `readme.md`    | this getting started guide     |


## Two Ways to Run

**A: Standalone (fast local iteration)**

Boot the extension on its own. The pre-filled `.base/` model and the test data in `test/data/` give you a fully browsable app.

    npm install
    cds watch          # → http://localhost:4006

Edit `./app/extensions.cds` or `./app/fiori.cds`, save, and `cds watch` reloads.

**B: Push to a tenant**

The round-trip you use once you're happy with the extension:

    cds pull           # refresh the base model from the SaaS app
    cds push           # activate the extension on your tenant


## Learn More

Learn more at https://cap.cloud.sap/docs/guides/extensibility/customization.
```

:::

### 5. Provide Reference Logic for Local Runs {#reference-wiring}

`cds pull` delivers the SaaS app's **model** (the compiled CSN with all services, entities, and annotations) but _not_ its **server-side handler code**. That code stays on the provider's side. For a model-only extension that's exactly right: you extend the model, you don't ship logic. But it has one consequence for _local_ test-drives.

When you run the extension standalone with `cds watch`, the app boots against the pulled model with **generic** CRUD handlers only. Anything the base app implemented in JavaScript is absent:

- **Primary keys aren't generated.** The base app assigns a new `Travel`'s `ID` in a `before CREATE` handler. Standalone, creating a record leaves the key empty and the insert fails.
- **Custom action logic is absent.** CAP still implements the status transitions declared in the pulled model for _Accept_, _Reject_, and _Reopen_. The provider's custom `deductDiscount` implementation is not included.

::: tip This is a local-only concern
On a real tenant your extension runs _inside_ the deployed SaaS app, so all of this wiring is already there. You only need it to make **standalone `cds watch`** behave like the deployed app.
:::

#### 5.1 Use Reference Wiring in Server.js

Bridge the gap with reference wiring in `srv/server.js`. Place it **directly** under `srv/`, where it runs as a regular Node.js bootstrap module during `cds watch`. Although `cds push` packages this file into the archive, the tenant activates only the model and does not run this local reference file. The generated project uses ES modules. Mark this file clearly as reference code:

::: code-group

```js [srv/server.js]
// ────────────────────────────────────────────────────────────────
// Reference logic for LOCAL runs only, NOT part of the extension.
// `cds pull` delivers the base *model*, not the base app's handlers.
// This reproduces just enough of them so a standalone `cds watch`
// behaves like the deployed app. On a model-only tenant this file is
// packaged but never executed, only the model is activated.
// ────────────────────────────────────────────────────────────────
import cds from '@sap/cds'

cds.once('served', () => {
  const { TravelService } = cds.services
  if (!TravelService) return
  const { Travels } = TravelService.entities

  // The base app generates a sequential key before persisting.
  const nextTravelId = async () => {
    const [active, draft] = await Promise.all([
      SELECT.one`max(ID) as maxID`.from(Travels),
      SELECT.one`max(ID) as maxID`.from(Travels.drafts),
    ])
    return Math.max(active?.maxID ?? 0, draft?.maxID ?? 0) + 1
  }
  TravelService.before('CREATE', Travels, async req => { req.data.ID ??= await nextTravelId() })
  TravelService.before('NEW', Travels.drafts, async req => { req.data.ID ??= await nextTravelId() })

  // Keep the discount button clickable without implementing its calculation.
  TravelService.on('deductDiscount', Travels, req => req.data ?? {})
})

export default cds.server
```

:::

That's all a model-only template needs: keys get generated, the list report's actions no longer break, and the app is fully browsable locally. When the base app changes its behavior, refresh this file by hand, it's a convenience copy, not something `cds pull` keeps in sync.

### 6. Provide Extension Guides {#guide}

Give your customers a short guide on extending *your* app. Keep it focused on what is **specific to your application**, and point to this CAP extensibility guide for the generic mechanics rather than repeating them. For example, starting a project from your template, `cds pull`, writing and pushing an extension and so on.

The app-specific parts worth documenting:

- **What can be extended**: which services and entities, to what degree, and which namespace to use for new entities. See [extension restrictions](#restrictions) and [About Extension Models](#about-extension-models).
- **Where to connect**: the URLs of your deployed test and production tenants, and how customers obtain them.
- **In-model documentation**: add [doc comments](../../cds/cdl#doc-comments) on the extensible services and entities, so they're self-describing in the extension developer's editor.

### 7. Deploy Application

Before deploying your SaaS application to the cloud, you can [test-drive it locally](../multitenancy/index#test-drive-locally).
Prepare by going back to your app with `cd xtravels`.

With your application enabled and prepared for extensibility, you're ready to deploy the application as described in the  [Deployment Guide](../deploy/).

## As a SaaS Customer {#prep-as-operator}

As a subscriber, you tailor the SaaS app to your needs by adding extensions. You develop them in a standard CAP project that **extends** the subscribed application.

Ideally you start from an **application-specific template** the provider ships (see [Provide Template Projects](#templates)). A good template already carries a pre-filled `.base/` base model, so the project compiles right after `npm install`, with **no pull needed**. The following steps assume that common case and point out where a pull comes in.

::: details On BTP…

To extend a SaaS app deployed to BTP, you first subscribe to it [through the BTP cockpit](../multitenancy/index#subscribe-via-btp-cockpit), and your tenant admin assigns you the `cds.ExtensionDeveloper` role. Refer to the [Deployment Guide](../deploy/to-cf) for more details on remote deployments.

For the test-to-production workflow, prepare separate test and production subscriptions using the same subscription steps.

In the following `cds` commands, replace the local sidecar URL with the URL of the deployed App Router, and authenticate with a passcode. See [`cds login`](#cds-login) for a simplified workflow that saves you from repeating options and passcodes.

:::

### 1. Start an Extension Project {#start-ext-project}

Extension projects are standard CAP projects extending the subscribed application. SaaS providers usually provide **application-specific templates**, which extension developers can download and open in their editor.

You can therefore use the extension template created in your walkthrough [as SaaS provider](#templates).
Open the `xtravels-ext` folder in your editor (it sits next to the `samples` workspace). Here's how you do it using VS Code:

```sh
code ../../xtravels-ext
```

![README.md getting-started content for the XTravels extension project template.](assets/xtravels-ext-readme.png){.ignore-dark}

### 2. Get the Base Model

Your extension references the base model through `using … from '@capire/xtravels'`, so the model has to be present before the project compiles. There are three cases:

- **The template ships a pre-filled `.base/`** (recommended): check for `.base/index.csn` containing the base model and `.base/package.json` with `"name": "@capire/xtravels"`. A folder containing only the scaffolded bookshop placeholder isn't a pre-filled model. With both files in place, run `npm install`.
- **Extending a deployed SaaS app on BTP**: pull the base model from the subscribed app, giving its App Router URL and your tenant subdomain. You'll be prompted for a passcode:

  ```sh
  cds pull --from <app-url> -s <subdomain>
  npm install
  ```

  To avoid repeating these options (and the passcode) on later pulls and pushes, run [`cds login`](#cds-login) once.

- **Testing against a local setup**: bring up the SaaS app and its sidecar and pull locally, as described in [Set Up the Extension Project Locally](#local-setup).

Pulling downloads the base model as a package into the npm workspace folder `.base` and wires the extension _package.json_ to reference it, then `npm install` links it under `node_modules/@capire/xtravels`. For the detailed mechanics and `cds pull` options, see [Pull the Base Model](#pull-base).

### 3. Write the Extension {#write-extension }

Edit the files _app/extensions.cds_ and _app/fiori.cds_ and replace their content with the following:

::: code-group

```cds [app/extensions.cds]
namespace x_travels.ext; // for new entities like x_CostCenters below
using { sap, sap.capire.travels.Travels } from '@capire/xtravels';

extend Travels with { // 2 new fields....
  x_priority   : String enum {high; medium; low} default 'medium';
  x_CostCenter : Association to x_CostCenters default 'TRAVEL';
}

entity x_CostCenters : sap.common.CodeList { // Value Help
  key code : String(10);
}
```

```cds [app/fiori.cds]
namespace x_travels.ext; // only applies to new entities defined below
using { TravelService, sap.capire.travels.Travels } from '@capire/xtravels';
using from './extensions';

annotate Travels:x_priority with @title: 'Priority';
annotate x_travels.ext.x_CostCenters:name with @title: 'Cost Center';

annotate TravelService.Travels with @UI.LineItem: [
  ... up to { Value: Description },
  { Value: x_priority },
  { Value: x_CostCenter.name },
  ...
];
```

:::

[Learn more about what you can do in CDS extension models](#about-extension-models){.learn-more}

New entities are added in `x_travels.ext`, the dedicated namespace allowed by the provider. You can use any entity name within this namespace.

::: tip Both fields carry a default
`x_priority` defaults to `medium`, and `x_CostCenter` defaults to the `TRAVEL` code list entry. A `default` on an association sets its foreign key (`x_CostCenter_code`), so it behaves just like the scalar default on `x_priority`. When the extension is activated, these defaults are applied as `ADD COLUMN … DEFAULT …`, which also fills the column for every existing travel, so the tenant starts with sensible values instead of empty cells, and users only need to change the exceptions.
:::


<!-- REVISIT: do we need to say that? -->
::: tip
Make sure **no syntax errors** are shown in the [CDS editor](../../tools/cds-editors#vscode) before going on to the next steps.
:::

### 4. Test-Drive Locally {#test-locally}

To conduct an initial test of your extension, run it locally with `cds watch`:

```sh
cds watch
```

> This command starts a local Node.js application server serving your extension along with the base model and supplied test data stored in an in-memory database.<br>
> It doesn't include any custom application logic though.

::: tip Serving on port 4006
The template's _package.json_ fixes the port via `cds.server.port: 4006` (see [Create an Extension Project](#templates)), so `cds watch` serves at `http://localhost:4006` without a `--port` flag. If your template omits that setting, pass `cds watch --port 4006` instead.
:::

#### Add Local Test Data

To improve local test drives, you can add _local_ test data for extensions.

1. Edit the template-provided file `test/data/sap.capire.travels-Travels.csv` and add data for the new fields as follows:
::: code-group

```csv [test/data/sap.capire.travels-Travels.csv]
ID,Description,BeginDate,EndDate,BookingFee,Currency_code,Status_code,Agency_ID,Customer_ID,x_priority,x_CostCenter_code
1,"Business Trip for Christine, Pierre",2026-08-04,2026-08-04,20,USD,O,070007,000608,high,TRAVEL
2,Vacation,2026-08-04,2027-06-02,80,USD,O,070046,000093,low,SALES
```

:::

2. From the `xtravels-ext` folder:
```sh
mkdir -p db/data
```

3. Create a new file `db/data/x_travels.ext-x_CostCenters.csv` with this content:

::: code-group

```csv [db/data/x_travels.ext-x_CostCenters.csv]
code,name,descr
TRAVEL,"Travel & Expenses","Travel and expenses cost center"
SALES,"Sales","Sales department cost center"
OPS,"Operations","Operations cost center"
```

:::

::: tip `test/data/` vs `db/data/`
The `x_CostCenters` code list is your extension's own [_(real) initial data_](../databases/initial-data#initial-vs-test-data): the **value help** that labels the `TRAVEL`/`SALES`/`OPS` codes. Its configuration data users don't change through the app, so it belongs under `db/data/`, from where it both loads locally _and_ ships to the tenant with `cds push`. The preceding Travels rows go under `test/data/`, which loads **only** during local `cds watch` and never reaches the tenant. See [Add Data](#add-data) for why writeable data like `Travels` must stay local.
:::

#### Verify the Extension

Open the [Travels Fiori Preview](http://localhost:4006/$fiori-preview/TravelService/Travels#preview-app) in a **new private browser window** and log in as `bob`. Confirm that the _Priority_ and _Cost Center_ fields contain values. The template's test data also fills _Customer_, _Agency_, and _TravelStatus_, as shown here:

![Travels Fiori preview with high and low Priority, Cost Centers Travel & Expenses and Sales, customer and agency names, and Open travel status.](assets/xtravels-fiori-preview-ext.png){.mute-dark}

> The table adapts to the available width. If the _Cost Center_ is hidden, widen the browser window to display it.

> Note: the two rows shown come from your local `test/data/Travels`, and their _Cost Center_ labels resolve against the `x_CostCenters` code list.

The Travels rows stay in the local sandbox and aren't processed during activation to the tenant; the `x_CostCenters` code list under `db/data/`, however, ships with the extension, see [Add Data](#add-data).

### 5. Push to Test Tenant {#push-extension }

Let's push your extension to the deployed application in your test tenant for final verification before pushing to production.

```sh
cds push --to http://localhost:4005 -u bob:
```

::: tip
`cds push` runs a `cds build` on your extension project automatically.
:::

::: details Prepacked extensions...
To push a ready-to-use extension archive (.tar.gz or .tgz), run `cds push <archive or URL>`. The argument can be a local path to the archive or a URL to download it from.
Run `cds help push` to see all available options.
:::

> You pushed the extension with user `bob`, which in your local setup ensures they're sent to your test tenant `t1-ext`, not the production tenant `t1`.

::: details Building extensions...

`cds build` compiles the extension model and validates the constraints defined by the SaaS application, for example, it checks if the entities are extendable.
It fails if there are compilation or validation errors, which also aborts `cds push`.

_Warning_ messages related to the SaaS application base model are reclassified as _info_ messages. As a consequence they aren't shown by default.
Execute `cds build --log-level info` to display all messages, although they're not of interest for the extension developer.

:::

#### Verify the Extension {#test-extension }

Verify that your extensions are applied correctly by opening the [XTravels UI](http://localhost:4114/travels/webapp/index.html) in a **new private browser window**, log in as `bob`, and check that the new columns _Priority_ and _Cost Center_ are displayed as in the following screenshot. Your local Travels test data stayed on your machine, so every travel shows the model defaults: _Priority_ is `medium` and _Cost Center_ is _Travel & Expenses_. The labels come from the `x_CostCenters` code list you placed under `db/data/`, which shipped to the tenant with the push, see the [next step](#add-data) for what that means.

![Deployed XTravels Fiori UI with extension columns Priority, set to the default value medium, and Cost Center, set to the default value Travel & Expenses for every travel.](assets/xtravels-deployed-ext.png){.mute-dark}

As in the [local preview](#test-locally), widen the browser window if _Cost Center_ is hidden.

### 6. Add Data {#add-data}

You already shipped data with your extension: the `x_CostCenters` code list under `db/data/`. That's why _Cost Center_ shows the label _Travel & Expenses_ rather than the raw code `TRAVEL` on the tenant, the code list traveled with the `cds push` and provides the **value help** that labels the codes and lets users re-classify travels.

Files under `db/data/` are your extension's [_(real) initial data_](../databases/initial-data#initial-vs-test-data): they load locally _and_ activate on the tenant. Restrict this to **configuration data** that users don't change through the app, such as a code list. Anything under `test/data/` (like your local `Travels` rows) stays on your machine and never reaches the tenant.

The [provider's namespace allowance](#restrictions) permits these uploads for entities in `x_travels.ext`. Name each CSV after its fully qualified entity name, for example, `x_travels.ext-x_CostCenters.csv` for `x_travels.ext.x_CostCenters`.

::: warning Ship only configuration data, never writeable data
It's tempting to also pre-fill the _Cost Center_ of individual travels by shipping a `db/data/sap.capire.travels-Travels.csv`. Don't do that for production. `Travels` is writeable transactional data, and on SAP HANA shipped CSVs [are deployed as `.hdbtabledata`, exclusively owned by the deployment and **overwritten on every redeployment**](../databases/hana#csv-data-gets-overridden), which resets whatever users entered. Only ship data that can't be changed through the app, such as code lists. To pre-populate a writeable column, use a model `default` (as `x_CostCenter` does), it's applied once when the column is added and never overwrites later edits. Let users take it from there through the value help.
:::

[Learn more about adding data to extensions](#add-data-to-extensions) {.learn-more}

### 7. Activate the Extension {#push-to-prod}

Finally, after all tests, verifications and approvals are in place, you can push the extension to your production tenant:

```sh
cds push --to http://localhost:4005 -u carol:
```

> You pushed the extension with [mock user](../../node.js/authentication#mock-users) `carol`, which in your local setup ensures they're sent to your **production** tenant `t1`.

::: tip Simplify your workflow with `cds pull` and `cds push`

Particularly when extending deployed SaaS apps, refer to [`cds login`](#cds-login) to save project settings and authentication data for later reuse.

:::

Activating an extension changes the tenant's database schema. Model extensions are **additive**: later pushes add fields and entities, but removing or retyping an activated element is constrained. On SAP HANA, removing a field drops its column and the data in it; a removed entity leaves its table in place. See [Extension Lifecycle and Schema Changes](../multitenancy/mtxs#extension-lifecycle) before you rely on changing or rolling one back.

# Appendices

<style scoped>
  h1#appendices { margin-top: 5em; border-top: .5px solid #666 }
  h1#appendices::before { content:"" }
</style>

## Configuring App Router {#app-router}

In a deployed multitenant SaaS application, you need to set up the App Router correctly. This setup lets the CDS command-line utilities connect to the MTX Sidecar without needing to authenticate again. If you haven't used both the `cds add multitenancy` and `cds add approuter` commands, it's likely that you'll need to tweak the App Router configuration. You can do this by adding a route to the MTX Sidecar.

```json [app/router/xs-app.json]
{
  "routes": [
    {
      "source": "^/-/cds/.*",
      "destination": "mtx-api",
      "authenticationType": "none"
    }
  ]
}
```

This ensures that the App Router doesn't try to authenticate requests to MTX Sidecar, which would fail. Instead, the Sidecar authenticates requests itself.

<div id="configureiaslogin" />

## About Extension Models

This section explains in detail about the possibilities that the _CDS_ language provides for extension models.

All names are subject to [extension restrictions defined by the SaaS app](../multitenancy/mtxs#extensibility-config).

### Extending the Data Model

Following [the extend directive](../../cds/cdl#extend) it's straightforward to extend the application with the following new artifacts:

- Extend existing entities with new (simple) fields.
- Create new entities.
- Extend existing entities with new associations.
- Add compositions to existing or new entities.
- Supply new or existing fields with default values, range checks, or value list (enum) checks.
- Define a mandatory check on new or existing fields.
- Define new unique constraints on new or existing entities.

Import common types and aspects from the pulled base-model package, which already contains their definitions:

```cds
using {
  sap.capire.travels,
  cuid, managed, Country, sap.common.CodeList
} from '@capire/xtravels';

namespace x_travels.ext;

// extend existing entity
extend travels.Travels with {
  x_Approver    : Association to one x_Approvers;
  x_CostCenter  : Association to one x_CostCenters;
  x_priority    : String @assert.range enum {high; medium; low} default 'medium';
  x_Notes       : Composition of many x_Notes on x_Notes.parent = $self;
}
// new entity - as association target
entity x_Approvers : cuid, managed {
  email         : String;
  firstName     : String;
  lastName      : String;
  department    : String;
  level         : String   @assert.range enum {junior; senior; executive} default 'senior';
  approvalLimit : Decimal  @assert.range: [ 0.0, 100000.0 ] default 5000.0;
  PostalAddresses : Composition of many x_ApproverPostalAddresses on PostalAddresses.Approver = $self;
}

// new unique constraint (secondary index)
annotate x_Approvers with @assert.unique: { email: [ email ] } {
  email @mandatory;  // mandatory check
}

// new entity - as composition target
entity x_ApproverPostalAddresses : cuid, managed {
  Approver     : Association to one x_Approvers;
  description  : String;
  street       : String;
  town         : String;
  country      : Country;
}

// new entity - as code list
entity x_CostCenters: CodeList {
  key code : String(10);
}

// new entity - as composition target
entity x_Notes : cuid, managed {
  parent      : Association to one travels.Travels;
  number      : Integer;
  noteLine    : String;
}
```

::: tip
This example provides annotations for business logic handled automatically by CAP as documented in [_Providing Services_](../services/constraints).
:::
Learn more about the [basic syntax of the `annotate` directive](../../cds/cdl#annotate) {.learn-more}

### Extending the Service Model

In `TravelService`, the new entities `x_ApproverPostalAddresses` and `x_Notes` are automatically included since they're targets of the corresponding _compositions_.

The new entities `x_Approvers` and `x_CostCenters` are [autoexposed](../services/providing-services#auto-exposed-entities) in a read-only way. Only `x_CostCenters` is a [CodeList](../../cds/common#aspect-codelist). If you want to change how they're exposed, expose them explicitly:

```cds
using { TravelService } from '@capire/xtravels';

extend service TravelService with {
  entity x_Approvers   as projection on x_travels.ext.x_Approvers;
  entity x_CostCenters as projection on x_travels.ext.x_CostCenters;
}
```

### Extending UI Annotations

The following snippet demonstrates which UI annotations you need to expose your extensions to the SAP Fiori elements UI.

Add UI annotations for the new entities `x_Approvers, x_ApproverPostalAddresses, x_CostCenters, x_Notes`:

```cds
using { TravelService } from '@capire/xtravels';

// new entity -- draft enabled
annotate TravelService.x_Approvers with @odata.draft.enabled;

// new entity -- titles
annotate TravelService.x_Approvers with {
  ID            @(
    UI.Hidden,
    Common : {Text : email}
  );
  firstName     @title : 'First Name';
  lastName      @title : 'Last Name';
  email         @title : 'Email';
  department    @title : 'Department';
  level         @title : 'Level';
  approvalLimit @title : 'Approval Limit';
}

// new entity -- titles
annotate TravelService.x_ApproverPostalAddresses with {
  ID          @(
    UI.Hidden,
    Common : {Text : description}
  );
  description @title : 'Description';
  street      @title : 'Street';
  town        @title : 'Town';
  country     @title : 'Country';
}

// new entity -- titles
annotate x_CostCenters : code with @(
  title : 'Cost Center Code',
  Common: { Text: name, TextArrangement: #TextOnly }
);


// new entity in service -- UI
annotate TravelService.x_Approvers with @(UI : {
  HeaderInfo       : {
    TypeName       : 'Approver',
    TypeNamePlural : 'Approvers',
    Title          : { Value : email}
  },
  LineItem         : [
    {Value : firstName},
    {Value : lastName},
    {Value : email},
    {Value : level},
    {Value : approvalLimit}
  ],
  Facets           : [
  {$Type: 'UI.ReferenceFacet', Label: 'Main', Target : '@UI.FieldGroup#Main'},
  {$Type: 'UI.ReferenceFacet', Label: 'Approver Postal Addresses', Target: 'PostalAddresses/@UI.LineItem'}
],
  FieldGroup #Main : {Data : [
    {Value : firstName},
    {Value : lastName},
    {Value : email},
    {Value : level},
    {Value : approvalLimit}
  ]}
});

// new entity -- UI
annotate TravelService.x_ApproverPostalAddresses with @(UI : {
  HeaderInfo       : {
    TypeName       : 'ApproverPostalAddress',
    TypeNamePlural : 'ApproverPostalAddresses',
    Title          : { Value : description }
  },
  LineItem         : [
    {Value : description},
    {Value : street},
    {Value : town},
    {Value : country_code}
  ],
  Facets           : [
    {$Type: 'UI.ReferenceFacet', Label: 'Main', Target : '@UI.FieldGroup#Main'}
  ],
  FieldGroup #Main : {Data : [
    {Value : description},
    {Value : street},
    {Value : town},
    {Value : country_code}
  ]}
}) {};

// new entity -- UI
annotate TravelService.x_CostCenters with @(
  UI: {
    HeaderInfo: {
      TypeName       : 'Cost Center',
      TypeNamePlural : 'Cost Centers',
      Title          : { Value : code }
    },
    LineItem: [
      {Value: code},
      {Value: name},
      {Value: descr}
    ],
    Facets: [
      {$Type: 'UI.ReferenceFacet', Label: 'Main', Target: '@UI.FieldGroup#Main'}
    ],
    FieldGroup#Main: {
      Data: [
        {Value: code},
        {Value: name},
        {Value: descr}
      ]
    }
  }
) {};

// new entity -- UI
annotate TravelService.x_Notes with @(
  UI: {
    HeaderInfo: {
      TypeName       : 'Note',
      TypeNamePlural : 'Notes',
      Title          : { Value : number }
    },
    LineItem: [
      {Value: number},
      {Value: noteLine}
    ],
    Facets: [
      {$Type: 'UI.ReferenceFacet', Label: 'Main', Target: '@UI.FieldGroup#Main'}
    ],
    FieldGroup#Main: {
      Data: [
          {Value: number},
          {Value: noteLine}
      ]
    }
  }
) {};
```

#### Extending Array Values

Extend the existing UI annotation of the existing `Travels` entity with new extension fields and new facets using the special [syntax for array-valued annotations](../../cds/cdl#extend-array-annotations).

```cds
// extend existing entity Travels with new extension fields and new composition
annotate TravelService.Travels with @(
  UI: {
    LineItem: [
      ... up to { Value: Description },                     // head
      {Value: x_Approver_ID,      Label:'Approver'},        //> extension field
      {Value: x_CostCenter.code,  Label:'Cost Center'},     //> extension field
      {Value: x_priority,         Label:'Priority'},        //> extension field
      ...,                                                  // rest
    ],
    Facets: [...,
      {$Type: 'UI.ReferenceFacet', Label: 'Notes', Target: 'x_Notes/@UI.LineItem'} // new composition
    ],
    FieldGroup#Details: {
      Data: [...,
        {Value: x_Approver_ID,      Label:'Approver'},        // extension field
        {Value: x_CostCenter.code,  Label:'Cost Center'},     // extension field
        {Value: x_priority,         Label:'Priority'}         // extension field
      ]
    }
  }
);

```

The advantage of this syntax is that you don't have to replicate the complete array content of the existing UI annotation, you only have to add the delta.

#### Semantic IDs

Finally, exchange the display ID (which is by default a GUID) of the new `x_Approvers` entity with a human readable text which in your case is given by the unique property `email`.

```cds
// new field in existing service -- exchange ID with text
annotate TravelService.Travels:x_Approver with @(
  Common: {
    //show email, not id for Approver in the context of Travels
    Text: x_Approver.email  , TextArrangement: #TextOnly,
    ValueList: {
      Label: 'Approvers',
      CollectionPath: 'x_Approvers',
      Parameters: [
        { $Type: 'Common.ValueListParameterInOut',
          LocalDataProperty: x_Approver_ID,
          ValueListProperty: 'ID'
        },
        { $Type: 'Common.ValueListParameterDisplayOnly',
          ValueListProperty: 'email'
        }
      ]
    }
  }
);
```

### Localizable Texts

To externalize translatable texts, use the same approach as for standard applications, that is, create a _i18n/i18n.properties_ file:

::: code-group

```properties [i18n/i18n.properties]
CostCenter_name_col = Cost Center
Travels_priority_col = Priority
```

:::

Replace the corresponding titles in _app/fiori.cds_ with the keys from the properties file:

::: code-group

```cds [app/fiori.cds]
annotate sap.capire.travels.Travels:x_priority
  with @title: '{i18n>Travels_priority_col}';
annotate x_travels.ext.x_CostCenters:name
  with @title: '{i18n>CostCenter_name_col}';
```

:::

Build the updated extension and [push it to your test tenant](#push-extension). For a cloud test subscriber with a [saved login](#cds-login), run:

```sh
cds build
cds push --to <test-app-url> -s <test-subdomain>
```

Open the test tenant's application UI in a new private browser window and confirm that the column titles resolve to _Priority_ and _Cost Center_.

Properties files must be placed in the `i18n` folder.  If an entry with the same key exists in the SaaS application, the translation of the extension has preference.

> This feature is available with `@sap/cds` 6.3.0 or higher.

[Learn more about localization](../uis/i18n){.learn-more}

## Simplify Your Workflow With `cds login` {#cds-login}

As a SaaS extension developer, you have the option to log in to the SaaS app, and thus authenticate only once.
Logging in allows you to re-run `cds pull` and `cds push` against the app without repeating the same options over and over again – and you can avoid generating a passcode every time.

Run `cds login --save-refresh-token` once to save both the access token and refresh token for later use. The command fetches tokens using OAuth2 from XSUAA. It also stores settings for the current project, such as the app URL and tenant subdomain.

### Where Tokens Are Stored

Tokens are saved in the desktop keyring by default
(libsecret on Linux, Keychain Access on macOS, or Credential Vault on Windows).

Using the keyring is more secure because, depending on the platform, you can lock and unlock it, and data saved by `cds login` may be inaccessible to other applications you run.

> For details, refer to the documentation of the keyring implementation used on your development machine.

`cds login` therefore uses the keyring by default. To enable this, you need to install an additional Node.js module, [_keytar_](https://www.npmjs.com/package/keytar):

```sh
npm i -g keytar
```

If you decide against using the keyring, you can request `cds login` to write to a plain-text file by appending `--plain`.

::: tip Switching to and from plain-text
Once usage of the `--plain` option changes for a given SaaS app, `cds login` migrates pre-existing authentication data from the previous storage to the new storage.
:::

::: warning Handle secrets with caution
Local storage of authentication data incurs a security risk: a potential malicious, local process might be able to perform actions you're authorized for, with the SaaS app, as your tenant.
:::

> In SAP Business Application Studio, plain-text storage is enforced when using `cds login`, since no desktop keyring is available. The plain-text file resides in encrypted storage.

### How to Login

If you work with Cloud Foundry (CF) and you've got the `cf` client installed, you can call `cds login` with just a passcode. The command runs the `cf` client to determine suitable apps from the org and space that you're logged in to. The client allows you to interactively choose the login target from a list of apps and their respective URLs.

To log in to the SaaS app in this way, first change to the folder you want to use for your extension project. Then run the following command (the one-time passcode is prompted interactively if omitted):

```sh
cds login --save-refresh-token [-p <passcode>]
```

:::details Advanced options

If you need to call `cds login` automatically without user interaction, use the [Client Credentials](https://www.oauth.com/oauth2-servers/access-tokens/client-credentials/) grant, which doesn't require a passcode.

Provide the client ID with either a client secret or a certificate and private key.

Obtain the credentials from the `VCAP_SERVICES` environment variable in your deployed MTX server (`@sap/cds-mtxs`). In the JSON value, navigate to `xsuaa[0].credentials`.

- For X.509 (mTLS), set `CDS_LOGIN_CLIENT_CERT` and `CDS_LOGIN_CLIENT_KEY` to the PEM contents of the certificate and private key from the `certificate` and `key` properties. Pass only the client ID to `--mtls`:

  ```sh
  cds login <app-url> -s <subdomain> --mtls <clientid>
  ```

- For a client secret, use the `clientsecret` property. Set `CDS_LOGIN_CLIENT_SECRET` for automated login, or omit it to enter the secret at the prompt:

  ```sh
  cds login <app-url> -s <subdomain> --client <clientid>
  ```

**Note:** The `key` and `clientsecret` properties are secrets that shouldn't be stored in an unsafe location in productive scenarios!

[Learn more about environment variables / `VCAP_SERVICES`.](../../node.js/cds-connect#bindings-in-cloud-platforms){.learn-more}

:::

For a synopsis of all options, run `cds help login`.

:::details Login without CF CLI

If you don't work with CF CLI, additionally provide the application URL and the subdomain as they can't be determined automatically:

```sh
cds login <app-url> -s <subdomain> --save-refresh-token
```

The `<app-url>` is the URL that you get in your subscriber account when you subscribe to an application. You find the `<subdomain>` in the overview page of your subaccount in the SAP BTP Cockpit:

![Simplified UI, showing where to find the subdomain in the SAP BTP cockpit.](assets/subdomain-cockpit-sui.png)

:::

::: tip Multiple targets
Should you later want to extend other SaaS applications, you can log in to them as well, and it doesn't affect your other logins.
Logins are independent of each other, and commands like `cds pull` are authenticated based on the requested target.

For a test-to-production workflow, log in to production first and test last to keep test as the project's saved target:

```sh
cds login <production-app-url> -s <production-subdomain> --save-refresh-token
cds login <test-app-url> -s <test-subdomain> --save-refresh-token
```
:::

<div id="iaslogin" />

### Simplified Workflow

Once you've logged in to the SaaS app, you can omit the passcode, the app URL, and the tenant subdomain, so in your development cycle you can run:

```sh
cds pull
# develop your extension
cds push
# develop your extension
cds push
# …
```

::: tip Override saved values with options
With a saved production login, activate your extension in production by specifying both target values:

```sh
cds push --to <production-app-url> -s <production-subdomain>
```

These options override the saved target for this command. Subsequent commands without target options continue to use the saved test target.
:::

### Refreshing Tokens

Access tokens expire after a certain time. Pass `--save-refresh-token` when logging in to store the refresh token alongside the access token. Subsequent commands can use it to obtain a new access token after expiry. When the refresh token expires, log in again.

### Cleaning Up

To remove locally saved authentication data and optionally, the project settings, run `cds logout` inside your extension project folder.

Append `--delete-settings` to include saved project settings for the current project folder as well.

`cds help logout` is available for more details.

::: tip Re-authenticate when your role-collection assignments have changed
Run `cds logout` followed by `cds login --save-refresh-token` to fetch a token with the new scopes and retain refresh-token storage.
:::

### Debugging

In case something unexpected happens, set the variable `DEBUG=cli` in your shell environment before re-running the corresponding command.

::: code-group

```sh [macOS/Linux]
export DEBUG="cli"
```

```cmd [Windows]
set DEBUG=cli
```

```powershell [Powershell]
Set-Variable -Name "DEBUG" -Value "cli"
```

:::

## Add Data to Extensions

As described in [Add Data](#add-data), you ship [_(real) initial data_](../databases/initial-data#initial-vs-test-data) for your extension by placing `.csv` files under `db/data/`. Restrict this to **configuration data** that users don't change through the app, such as the `x_CostCenters` code list. Anything under `test/data/` stays local and is never activated on the tenant.

Be aware that initial data behaves differently per database, which is why writeable business data doesn't belong here:

- **SQLite (local `cds watch`):** CSV files are loaded with an `UPSERT`, so a file that lists only the primary key plus your _new_ columns updates just those columns of the matching rows. That's a convenience for local test data.
- **SAP HANA (production):** CSV files are deployed as [`.hdbtabledata`](https://help.sap.com/docs/hana-cloud-database/sap-hana-cloud-sap-hana-database-deployment-infrastructure-hdi-reference/table-data-hdbtabledata). The deployment takes [exclusive ownership of that data and overwrites it on every redeployment](../databases/hana#csv-data-gets-overridden), and you must provide the **full** set of columns and rows, partial-column updates like the SQLite case don't apply.

::: danger Don't ship data for writeable entities to production
Because SAP HANA overwrites owned CSV data on each redeployment, shipping initial data for a writeable entity like `Travels` wipes out whatever users entered. Ship code lists and other non-editable configuration only; let users maintain everything else through the app.
:::

<span id="afterAddingData" />
