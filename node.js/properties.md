---
embed: link
description: >
  Reference of all configuration properties available for configuring CAP Node.js applications via package.json, .cdsrc files, or environment variables.
---

<script setup>
import { data } from './properties.data.ts'
const { properties, version } = data
</script>

# CDS Properties

The following table lists all configuration properties that can be used to configure
<span class="nowrap">CAP Node.js {{ version }}</span>.
You can set them in your project's `package.json` (in the `"cds"` section), `.cdsrc.json`, `.cdsrc.yaml`, or as environment variables.

::: tip
In property paths `<index>` should be replaced with a number, `<key>` with an arbitrary string, and `<service>` with your service name.
Environment variables use underscores: `cds_requires_db_kind=sqlite` or dots in `.env` files: `cds.requires.db.kind=sqlite`.
:::

[Learn more about CDS Configuration.](./cds-env){.learn-more}

<table>
  <thead>
    <tr>
      <th class="anchor"></th>
      <th class="prop">Property</th>
      <th class="node-type">Type</th>
      <th class="default">Default Value</th>
      <th class="descr">Description</th>
    </tr>
  </thead>
  <tr v-for="p in properties" :key="p.name" :id="p.anchor">
    <td class="anchor"><a :href="'#'+p.anchor" class="header-anchor"></a></td>
    <td class="prop"      :class="{ group: p.header }">
      <Config :label="p.nameHTML">{{p.name}}={{ Array.isArray(p.defaultValue) ? `${JSON.stringify(p.defaultValue)}` : p.defaultValue }}</Config>
    </td>
    <td class="node-type" v-html="p.type" :title="p.typeFull"></td>
    <td class="default" v-html="p.defaultValueHTML"></td>
    <td class="descr"   v-html="p.description"></td>
  </tr>
</table>

<style scoped>
  .nowrap { white-space: nowrap; }
  h1:before {
    content: "Node.js"; display: block; font-size: 60%; margin: 0 0 .2em;
  }

  tr:hover .header-anchor, tr .header-anchor:focus { opacity: 1; }
  td.anchor { position: relative; }
  td.anchor .header-anchor {
    top: 50% !important;
    left: 50% !important;
    margin-left: 0;
    transform: translate(-50%, -50%);
  }

  td.group { font-weight:600; }
  th.anchor, td.anchor {
    width: 0;
    border-right:none;
  }
  th.prop,   td.prop { border-left:none; padding-left:0px;}
  thead {
    position: sticky;
    top: calc(var(--vp-nav-height, 44px) + var(--vp-layout-top-height, 0px));
    z-index: 4;
  }
  thead th {
    position: sticky;
    top: calc(var(--vp-nav-height, 44px) + var(--vp-layout-top-height, 0px));
    z-index: 5;
    background: var(--vp-c-bg);
  }
  table {
    display: table;
    width: max-content;
    min-width: 100%;
    overflow-x: visible;
  }
  th.node-type, td.node-type { white-space: nowrap; }
  th.default, td.default {
    white-space: normal;
    overflow-wrap: anywhere;
    word-break: break-word;
    min-width: 12ch;
  }
  td.default :deep(code) {
    display: inline-block;
    white-space: normal;
    overflow-wrap: anywhere;
    word-break: break-word;
    min-width: 12ch;
    max-width: 100%;
  }

  /* expand this extra wide table on big screens */
  @media screen and (min-width: 1600px) {
    th.prop, td.prop {
      width: 36ch;
      max-width: 36ch;
    }
    th.default, td.default {
      min-width: 24ch;
      width: 34ch;
      max-width: 34ch;
    }
    th.descr, td.descr { min-width: 64ch; }
    tr { position: initial; } /* for anchor to appear */
  }
</style>
