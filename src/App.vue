<script setup lang="ts">
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import { loadOwner } from '@/composables/useData'

onMounted(() => { loadOwner().catch(() => { /* header/footer fall back to defaults */ }) })
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <AppHeader />
    <main class="flex-1 w-full max-w-3xl mx-auto px-5 md:px-6">
      <RouterView v-slot="{ Component, route }"><Transition name="page" mode="out-in"><component :is="Component" :key="route.path" /></Transition></RouterView>
    </main>
    <AppFooter />
  </div>
</template>