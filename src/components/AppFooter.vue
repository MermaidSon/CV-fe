<script setup lang="ts">
import { computed } from 'vue'
import { store } from '@/stores/store'

const year = new Date().getFullYear()
const name = computed(() => store.ownerData.name || 'Vitalii Son')
const contacts = computed(() => store.ownerData.contacts ?? [])
</script>

<template>
  <footer class="border-t border-rule mt-24">
    <div class="max-w-3xl mx-auto px-5 md:px-6 py-8 flex flex-col md:flex-row md:justify-between gap-3 text-sm text-muted">
      <p>© {{ year }} {{ name }}</p>
      <ul class="flex gap-5 flex-wrap font-mono">
        <li v-for="c in contacts" :key="c.platform">
          <a v-if="c.link" :href="c.link" target="_blank" rel="noopener noreferrer" class="ulink">{{ c.text || c.platform }}</a>
          <span v-else>{{ c.text }}</span>
        </li>
      </ul>
    </div>
  </footer>
</template>