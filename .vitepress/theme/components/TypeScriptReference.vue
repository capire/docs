<template>
  <span class="typescript-reference ignore-header"
    @mouseenter="activate('icon', true)" @mouseleave="activate('icon', false)">
    <a ref="icon" :href="available ? withBase(href) : undefined" aria-label="TypeScript API reference"
      :aria-disabled="!available || undefined" tabindex="0"
      :aria-describedby="visible ? tooltipId : undefined"
      @focus="activate('focus', true)" @blur="activate('focus', false)" @click="close">
      <img :src="withBase('/logos/typescript.svg')" alt="TypeScript" width="24" height="24">
    </a>
    <Teleport to="body">
      <div v-if="visible" :id="tooltipId" ref="tooltip" role="tooltip" aria-live="polite"
        class="typescript-peek" :style="position"
        @mouseenter="activate('tooltip', true)" @mouseleave="activate('tooltip', false)">
        <div class="peek-title">TypeScript signature</div>
        <pre><code><template v-if="highlighted.length"><template v-for="(line, lineIndex) in highlighted" :key="lineIndex"><span v-for="(token, tokenIndex) in line" :key="tokenIndex" :style="highlightedTokenStyle(token, isDark)">{{ token.content }}</span><template v-if="lineIndex < highlighted.length - 1">{{ '\n' }}</template></template></template><template v-else>{{ signature || 'Loading signature…' }}</template></code></pre>
        <div class="peek-hint">{{ available ? 'Click the TS icon to open the full reference.' : 'Run the documentation build to generate type references.' }}</div>
      </div>
    </Teleport>
  </span>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, useId, watch } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'
import type { ThemedToken } from 'shiki'
import { signatureFromMarkdown, typeReferenceFilename } from '../../lib/type-signature.js'
import { highlightedTokenStyle } from '../../lib/type-highlighting.js'
import { escapeDismiss } from '../../lib/escape-dismiss.js'

const props = defineProps<{ href: string }>()
// Lazy raw imports work in both dev and static builds. Markdown is loaded as a
// string and displayed as escaped text, never compiled or inserted as HTML.
const documents = import.meta.glob('../../../node.js/types/*.md', { query: '?raw', import: 'default' })
const available = computed(() => {
  const name = typeReferenceFilename(props.href)
  return !!(name && documents[`../../../node.js/types/${name}`])
})
const icon = ref<HTMLElement>()
const tooltip = ref<HTMLElement>()
const tooltipId = useId()
const visible = ref(false)
const signature = ref('')
const highlighted = ref<ThemedToken[][]>([])
const { isDark } = useData()
const active = reactive({ icon: false, focus: false, tooltip: false })
const position = ref({ left: '0px', top: '0px' })
let hideTimer: ReturnType<typeof setTimeout> | undefined
let loading = false
let stopEscape: (() => void) | undefined

const VIEWPORT_MARGIN = 16
const TOOLTIP_GAP = 8

function reposition() {
  if (!visible.value || !icon.value || !tooltip.value) return
  const target = icon.value.getBoundingClientRect()
  const panel = tooltip.value.getBoundingClientRect()
  const left = Math.max(VIEWPORT_MARGIN, Math.min(target.left, window.innerWidth - panel.width - VIEWPORT_MARGIN))
  const top = target.bottom + panel.height + TOOLTIP_GAP <= window.innerHeight
    ? target.bottom + TOOLTIP_GAP : Math.max(TOOLTIP_GAP, target.top - panel.height - TOOLTIP_GAP)
  position.value = { left: `${left}px`, top: `${top}px` }
}

async function open() {
  visible.value = true
  await nextTick()
  reposition()
  if (loading || signature.value) return
  loading = true
  const requestedHref = props.href
  try {
    const name = typeReferenceFilename(requestedHref)
    const load = name ? documents[`../../../node.js/types/${name}`] : undefined
    if (!load) {
      signature.value = 'Type references are generated during the documentation build.'
      return
    }
    const markdown = load ? await load() as string : ''
    if (requestedHref !== props.href) return
    const code = signatureFromMarkdown(markdown, requestedHref.split('#')[1])
    signature.value = code || 'No compact signature available. Open the full reference for details.'
    if (code) {
      try {
        const { default: highlighter } = await import('./cds-playground/highlighter.js')
        const { tokens } = highlighter.codeToTokens(code, {
          lang: 'typescript', themes: { light: 'github-light', dark: 'github-dark' },
        })
        if (signature.value === code && requestedHref === props.href) highlighted.value = tokens
      } catch {
        // Keep the plain-text signature if highlighting cannot load.
      }
    }
  } catch {
    if (requestedHref === props.href) signature.value = 'Preview unavailable. Open the full reference for details.'
  } finally {
    loading = false
    await nextTick()
    reposition()
    if (requestedHref !== props.href && visible.value) void open()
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
watch(() => props.href, () => { signature.value = ''; highlighted.value = []; close() })
onMounted(() => {
  stopEscape = escapeDismiss(window, () => visible.value, close)
  window.addEventListener('resize', reposition)
  window.addEventListener('scroll', reposition, true)
})
onBeforeUnmount(() => {
  stopEscape?.()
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
