<script setup lang="ts">
import { computed } from 'vue'
import { store } from '@/stores/store'

const navItems = [
  { name: 'CV', path: '/cv' },
  { name: 'Work', path: '/work' },
  { name: 'Experience', path: '/experience' },
]
const name = computed(() => store.ownerData.name || 'Vitalii Son')
</script>

<template>
  <header class="border-b border-rule">
    <nav class="max-w-3xl mx-auto px-5 md:px-6 py-5 flex items-baseline justify-between gap-4 flex-wrap">
      <router-link to="/cv" class="font-serif text-lg font-semibold">{{ name }}</router-link>
      <ul class="flex gap-5 font-mono text-sm">
        <li v-for="item in navItems" :key="item.path">
          <router-link :to="item.path" class="text-muted hover:text-ink" active-class="!text-ink underline decoration-2 underline-offset-4 decoration-accent">{{ item.name }}</router-link>
        </li>
      </ul>
    </nav>
  </header>
</template>