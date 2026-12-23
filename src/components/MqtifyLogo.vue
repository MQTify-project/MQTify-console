<script setup>
defineProps({
  showConsole: { type: Boolean, default: false },
})
</script>

<template>
  <div class="inline-flex items-center gap-2.5 select-none">
    <svg class="w-7 h-7 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <line x1="7" y1="8" x2="16" y2="16" stroke="rgb(var(--rgb-primary-container))" stroke-width="2.4" stroke-linecap="round" />
      <line x1="25" y1="8" x2="16" y2="16" stroke="rgb(var(--rgb-primary))" stroke-width="2.4" stroke-linecap="round" />
      <line x1="7" y1="24" x2="16" y2="16" stroke="rgb(var(--rgb-tertiary))" stroke-width="2.4" stroke-linecap="round" />
      <line x1="25" y1="24" x2="16" y2="16" stroke="rgb(var(--rgb-primary))" stroke-width="2.4" stroke-linecap="round" />
      <circle cx="7" cy="8" r="3.2" fill="rgb(var(--rgb-primary-container))" />
      <circle cx="25" cy="8" r="3.2" fill="rgb(var(--rgb-primary))" />
      <circle cx="7" cy="24" r="3.2" fill="rgb(var(--rgb-tertiary))" />
      <circle cx="25" cy="24" r="3.2" fill="rgb(var(--rgb-primary-container))" />
      <circle cx="16" cy="16" r="3.6" fill="rgb(var(--rgb-primary))" />
    </svg>

    <span class="text-xl font-bold tracking-tight text-on-surface">
      MQTify<span v-if="showConsole" class="text-primary ml-1.5">Console</span>
    </span>
  </div>
</template>