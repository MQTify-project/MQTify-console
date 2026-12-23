<script setup>
import { Sun, Moon } from 'lucide-vue-next'
import { useTheme } from '@/composables/useTheme'

const { isDark, toggleTheme } = useTheme()
</script>

<template>
  <button
    type="button"
    @click="toggleTheme"
    :title="isDark ? 'Switch to Light Mode (Cobalt)' : 'Switch to Dark Mode (Obsidian)'"
    :aria-label="isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'"
    class="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-surface-container hover:bg-surface-container-high border border-outline-variant/40 dark:border-outline/60 text-on-surface-variant hover:text-primary transition cursor-pointer active:scale-95"
  >
    <Sun v-if="isDark" class="w-4 h-4 text-primary" />
    <Moon v-else class="w-4 h-4" />
  </button>
</template>