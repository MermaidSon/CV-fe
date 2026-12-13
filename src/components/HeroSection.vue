<script setup lang="ts">
import { computed, ref } from 'vue'
import { store } from '@/stores/store'
import { downloadCv } from '@/api/apiRoutes'

const owner = computed(() => store.ownerData)
const facts = [
  { v: '2+ years', k: 'of hands-on engineering' },
  { v: '4', k: 'people led — 3 developers + 1 analyst' },
  { v: '11', k: 'processes automated across IT, back office & production' },
]
const isDownloading = ref(false)
const downloadError = ref('')

async function onDownload() {
  if (isDownloading.value) return
  isDownloading.value = true
  downloadError.value = ''
  try {
    await downloadCv()
  } catch (e: any) {
    downloadError.value = e?.message ?? 'Could not download the CV right now.'
  } finally {
    isDownloading.value = false
  }
}
</script>

<template>
  <section class="pt-16 md:pt-24 stagger">
    <p class="font-mono text-sm text-muted mb-4 flex items-center gap-3"><span class="inline-block w-9 h-9 border border-ink grid place-items-center font-serif text-ink not-italic" aria-hidden="true">VS</span>Curriculum vitae</p>
    <h1 class="text-4xl md:text-6xl leading-[1.05] mb-4">{{ owner.name || 'Vitalii Son' }}</h1>
    <p class="font-serif text-xl md:text-2xl text-muted mb-8">
      {{ owner.position || 'Backend Developer & Systems / Business Analyst' }}
    </p>

    <p class="max-w-[65ch] mb-3">
      {{ owner.summary || 'Backend Developer and Systems/Business Analyst with hands-on experience in Delphi, Go, and C#.' }}
    </p>
    <p class="inline-flex items-center gap-2 font-mono text-sm border border-ink px-3 py-1 mb-10"><span class="w-2 h-2 bg-accent status-dot" aria-hidden="true"></span>Open to new opportunities</p>


    <dl class="grid grid-cols-3 border-y border-ink my-12 text-center md:text-left">
      <div v-for="f in facts" :key="f.k" class="py-5 md:px-4 first:md:pl-0 border-l first:border-l-0 border-rule">
        <dt class="font-serif text-3xl md:text-4xl text-accent leading-none">{{ f.v }}</dt>
        <dd class="font-mono text-xs text-muted mt-2">{{ f.k }}</dd>
      </div>
    </dl>
    <ul class="flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
      <li><router-link to="/experience" class="ulink">Experience</router-link></li>
      <li>
        <button type="button" class="ulink cursor-pointer disabled:opacity-60" :disabled="isDownloading" @click="onDownload">
          {{ isDownloading ? 'Downloading…' : 'Download CV (.docx)' }}
        </button>
      </li>
    </ul>
    <p v-if="downloadError" class="text-sm text-accent mt-4" role="alert">{{ downloadError }}</p>
  </section>
</template>