<script setup lang="ts">
defineProps<{ loading: boolean; error: string | null; empty?: boolean }>()
defineEmits<{ retry: [] }>()
</script>

<template>
  <p v-if="loading" class="font-mono text-sm text-muted py-8">Loading…</p>
  <div v-else-if="error" class="border border-rule p-5 my-8" role="alert">
    <p class="font-mono text-sm text-accent mb-2">Could not load data</p>
    <p class="text-sm text-muted mb-4">{{ error }}</p>
    <button type="button" class="font-mono text-sm border border-ink px-3 py-1 hover:bg-ink hover:text-paper cursor-pointer" @click="$emit('retry')">Retry</button>
  </div>
  <p v-else-if="empty" class="text-muted py-8">Nothing here yet.</p>
  <slot v-else />
</template>