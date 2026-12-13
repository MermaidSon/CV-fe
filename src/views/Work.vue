<script setup lang="ts">
import StateBlock from '@/components/StateBlock.vue'
import { useWork } from '@/composables/useData'

const { data, loading, error, retry } = useWork()
const pad = (n: number) => String(n + 1).padStart(2, '0')
</script>

<template>
  <section class="pt-14">
    <p class="font-mono text-sm text-muted mb-2">§ 02</p>
    <h1 class="text-3xl md:text-4xl mb-4">Selected work &amp; skills</h1>
    <p class="max-w-[65ch] text-muted mb-10">What I built and ran at IGS, and the tools behind it.</p>

    <StateBlock :loading="loading" :error="error" :empty="!data?.work?.length && !data?.technology?.length" @retry="retry">
      <h2 class="font-mono text-sm text-muted mb-2">Projects</h2>
      <ul class="mb-14 stagger">
        <li v-for="(w, i) in data?.work ?? []" :key="i" class="border-t border-ink py-6 grid md:grid-cols-[11rem_1fr] gap-x-8">
          <div>
            <p class="font-mono text-sm text-accent">{{ pad(i) }}</p>
            <h3 class="text-lg leading-snug">{{ w.title }}</h3>
          </div>
          <p class="max-w-[65ch] mt-1 md:mt-0">{{ w.text }}</p>
        </li>
      </ul>

      <h2 class="font-mono text-sm text-muted mb-2">Skills</h2>
      <dl>
        <div v-for="(t, i) in data?.technology ?? []" :key="i" class="border-t border-rule py-4 grid md:grid-cols-[11rem_1fr] gap-x-8">
          <dt class="font-semibold">{{ t.title }}</dt>
          <dd class="font-mono text-sm leading-7">{{ (t.items ?? []).join('  /  ') }}</dd>
        </div>
      </dl>
    </StateBlock>
  </section>
</template>