<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <div class="w-full space-y-6">
    <div class="text-sm text-on-surface-variant flex items-center gap-2">
      <span>Overview</span>
      <span class="text-outline-variant">/</span>
      <span class="text-on-surface font-medium">{{ route.meta.title }}</span>
    </div>

    <div class="w-full bg-surface-container-lowest border border-dashed border-outline-variant/60 dark:border-outline/70 rounded-2xl p-12 text-center transition-colors">
      <h2 class="text-lg font-semibold text-on-surface">{{ route.meta.title }}</h2>
      <p class="text-sm text-on-surface-variant mt-1">Placeholder view &mdash; coming soon.</p>
    </div>
  </div>
</template>