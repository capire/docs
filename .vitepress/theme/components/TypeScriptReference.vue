<template>
  <span class="typescript-reference ignore-header"
    @mouseenter="activate('icon', true)" @mouseleave="activate('icon', false)"
    @keydown.esc.prevent.stop="close">
    <a ref="icon" :href="withBase(href)" aria-label="TypeScript API reference"
      :aria-describedby="visible ? tooltipId : undefined"
      @focus="activate('focus', true)" @blur="activate('focus', false)" @click="close">
      <img :src="withBase('/logos/typescript.svg')" alt="TypeScript" width="24" height="24">
    </a>
    <Teleport to="body">
      <div v-if="visible" :id="tooltipId" ref="tooltip" role="tooltip" aria-live="polite"
        class="typescript-peek" :style="position"
        @mouseenter="activate('tooltip', true)" @mouseleave="activate('tooltip', false)">
        <div class="peek-title">TypeScript signature</div>
        <pre><code>{{ signature || 'Loading signature…' }}</code></pre>
        <div class="peek-hint">Click the TS icon to open the full reference.</div>
      </div>
    </Teleport>
  </span>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, reactive, ref, useId, watch } from 'vue'
import { useRoute, withBase } from 'vitepress'
import { signatureFromMarkdown, typeReferenceFilename } from '../../lib/type-signature.js'

const props = defineProps<{ href: string }>()
// Lazy raw imports work in both dev and static builds. Markdown is loaded as a
// string and displayed as escaped text, never compiled or inserted as HTML.
const documents = import.meta.glob('../../../nodejs/types/*.md', { query: '?raw', import: 'default' })
const icon = ref<HTMLElement>()
const tooltip = ref<HTMLElement>()
const tooltipId = useId()
const visible = ref(false)
const signature = ref('')
const active = reactive({ icon: false, focus: false, tooltip: false })
const position = ref({ left: '0px', top: '0px' })
let hideTimer: ReturnType<typeof setTimeout> | undefined
let loading = false

function reposition() {
  if (!visible.value || !icon.value || !tooltip.value) return
  const target = icon.value.getBoundingClientRect()
  const panel = tooltip.value.getBoundingClientRect()
  const left = Math.max(16, Math.min(target.left, window.innerWidth - panel.width - 16))
  const top = target.bottom + panel.height + 8 <= window.innerHeight
    ? target.bottom + 8 : Math.max(8, target.top - panel.height - 8)
  position.value = { left: `${left}px`, top: `${top}px` }
}

async function open() {
  visible.value = true
  await nextTick()
  reposition()
  if (loading || signature.value) return
  loading = true
  try {
    const name = typeReferenceFilename(props.href)
    const load = name ? documents[`../../../nodejs/types/${name}`] : undefined
    const markdown = load ? await load() as string : ''
    signature.value = signatureFromMarkdown(markdown) || 'No compact signature available. Open the full reference for details.'
  } catch {
    signature.value = 'Preview unavailable. Open the full reference for details.'
  } finally {
    loading = false
    await nextTick()
    reposition()
  }
}

function activate(target: keyof typeof active, value: boolean) {
  active[target] = value
  clearTimeout(hideTimer)
  if (Object.values(active).some(Boolean)) void open()
  else hideTimer = setTimeout(close, 150)
}

function close() {
  clearTimeout(hideTimer)
  visible.value = false
  active.icon = active.focus = active.tooltip = false
}

const route = useRoute()
watch(() => route.path, close)
watch(() => props.href, () => { signature.value = ''; close() })
onMounted(() => {
  window.addEventListener('resize', reposition)
  window.addEventListener('scroll', reposition, true)
})
onBeforeUnmount(() => {
  clearTimeout(hideTimer)
  window.removeEventListener('resize', reposition)
  window.removeEventListener('scroll', reposition, true)
})
</script>

<style scoped>
.typescript-reference {
  display: inline-flex;
  margin-left: 0.4em;
  vertical-align: middle;
}
.typescript-reference img {
  display: block;
  width: 24px;
  height: 24px;
}
.typescript-peek {
  position: fixed;
  box-sizing: border-box;
  z-index: 100;
  width: min(480px, calc(100vw - 32px));
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  box-shadow: var(--vp-shadow-3);
  padding: 12px;
  font-size: 13px;
  line-height: 1.5;
}
.peek-title { font-weight: 600; margin-bottom: 8px; }
.typescript-peek pre {
  margin: 0;
  padding: 10px;
  border-radius: 4px;
  background: var(--vp-code-block-bg);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  max-height: 18rem;
  overflow: auto;
  font-family: var(--vp-font-family-mono);
}
.peek-hint { margin-top: 8px; font-size: 12px; color: var(--vp-c-text-2); }
</style>
