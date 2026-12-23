<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: String, required: true },
  subtext: { type: String, required: true },
})
</script>

<template>
  <div class="bg-surface-container-lowest border border-outline-variant/40 dark:border-outline/50 rounded-2xl p-6 flex items-center justify-between transition-colors">
    <div>
      <p class="text-sm font-medium text-on-surface-variant">{{ label }}</p>
      <p class="text-3xl font-bold text-on-surface mt-1.5 tracking-tight">{{ value }}</p>
      <p class="text-xs text-on-surface-variant mt-1.5">{{ subtext }}</p>
    </div>
    <div class="text-on-surface-variant/60 shrink-0 ml-4">
      <slot name="icon" />
    </div>
  </div>
</template>