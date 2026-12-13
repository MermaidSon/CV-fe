<script setup lang="ts">
import StateBlock from '@/components/StateBlock.vue'
import { useResume } from '@/composables/useData'
import type { ResumeItem } from '@/types/resume'

const { data, loading, error, retry } = useResume()
const items = (): ResumeItem[] => data.value?.resume ?? []

/** "Label: text" -> bold label + text; "Result:" inside text is accented. */
function split(text: string) {
  const m = text.match(/^([^:]{3,48}):\s+([\s\S]+)$/)
  return m ? { label: m[1] ?? '', body: m[2] ?? text } : { label: '', body: text }
}
function parts(text: string) {
  return text.split(/(Result:)/i).filter(Boolean).map(t => ({ t, mark: /^result:$/i.test(t) }))
}
const pad = (n: number) => String(n + 1).padStart(2, '0')
</script>

<template>
  <section class="pt-14">
    <p class="font-mono text-sm text-muted mb-2">§ 01</p>
    <h1 class="text-3xl md:text-4xl mb-10">Experience &amp; education</h1>

    <StateBlock :loading="loading" :error="error" :empty="!items().length" @retry="retry">
      <ol class="stagger">
        <li v-for="(r, i) in items()" :key="i" class="grid md:grid-cols-[11rem_1fr] gap-x-8 gap-y-2 border-t border-ink py-8">
          <div class="font-mono text-sm">
            <p class="text-accent">{{ pad(i) }}</p>
            <p class="text-muted">{{ r.period }}</p>
          </div>
          <div>
            <h2 class="text-xl leading-snug">{{ r.position }}</h2>
            <p class="font-mono text-sm mb-3"><a v-if="r.company_url" :href="r.company_url" target="_blank" rel="noopener noreferrer" class="ulink">{{ r.company }} ↗</a><span v-else class="text-accent">{{ r.company }}</span></p>
            <p class="mb-5 max-w-[65ch] text-muted">{{ r.description }}</p>
            <ul v-if="r.works?.length" class="space-y-3 max-w-[65ch]">
              <li v-for="(w, j) in r.works" :key="j" class="flex gap-3 text-[0.95rem]">
                <span class="text-accent font-mono" aria-hidden="true">›</span>
                <span>
                  <strong v-if="split(w).label" class="font-semibold">{{ split(w).label }}. </strong>
                  <template v-for="(p, k) in parts(split(w).body)" :key="k"><strong v-if="p.mark" class="text-accent font-semibold">{{ p.t }}</strong><template v-else>{{ p.t }}</template></template>
                </span>
              </li>
            </ul>
          </div>
        </li>
      </ol>
    </StateBlock>
  </section>
</template>