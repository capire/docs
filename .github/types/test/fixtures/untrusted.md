
<script setup>
import { writeFileSync } from 'node:fs';
writeFileSync(process.env.TYPES_SECURITY_SENTINEL, 'raw script executed');
</script>

<img src="x" onerror="untrustedBrowserCode()">
<iframe src="https://untrusted.example/"></iframe>
<div v-html="untrustedBrowserCode()">Unsafe directive</div>
<span style="background-image:url(https://untrusted.example/);position:fixed;color:expression(untrustedBrowserCode())">Unsafe style</span>
<a href="java&#x73;cript:untrustedBrowserCode()">Encoded unsafe URL</a>
<a href="data:text/html,unsafe">Unsafe data URL</a>
<a href="//untrusted.example/">Protocol-relative URL</a>
![Private build file](../../private.txt)
![Private SVG asset](../../private.svg?raw)
{{ (() => { throw new Error('RAW_INTERPOLATION_EXECUTED') })() }}
