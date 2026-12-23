<script setup>
import { useRoute, useRouter } from 'vue-router'
import {
  LayoutGrid,
  Share2,
  TrendingUp,
  Bell,
  KeyRound,
  CreditCard,
  Pencil,
  FileText,
} from 'lucide-vue-next'
import MqtifyLogo from '@/components/MqtifyLogo.vue'
import ThemeToggle from '@/components/ThemeToggle.vue'

const route = useRoute()
const router = useRouter()

const navItems = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutGrid },
  { label: 'Broker Hub', to: '/broker-hub', icon: Share2 },
  { label: 'Telemetry', to: '/telemetry', icon: TrendingUp },
  { label: 'Alarms', to: '/alarms', icon: Bell },
  { label: 'API Keys', to: '/api-keys', icon: KeyRound },
  { label: 'Billing', to: '/billing', icon: CreditCard },
]
</script>

<template>
  <div class="min-h-screen flex bg-background text-on-surface transition-colors">
    <!-- Sidebar -->
    <aside class="w-60 shrink-0 bg-surface-container-lowest border-r border-outline-variant/40 dark:border-outline/50 flex flex-col justify-between transition-colors">
      <div>
        <!-- Brand -->
        <div class="h-16 px-5 flex items-center border-b border-outline-variant/25 dark:border-outline/30">
          <MqtifyLogo />
        </div>

        <!-- Navigation -->
        <nav class="px-3 pt-3 space-y-1">
          <RouterLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            :class="[
              'flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition',
              route.path === item.to
                ? 'bg-primary-fixed text-on-primary-fixed font-semibold border border-primary/20'
                : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface font-medium border border-transparent',
            ]"
          >
            <component :is="item.icon" class="w-4 h-4 shrink-0" />
            <span>{{ item.label }}</span>
          </RouterLink>
        </nav>
      </div>

      <!-- Bottom Free Plan Card -->
      <div class="m-3 p-4 rounded-xl bg-surface-container-low border border-outline-variant/40 dark:border-outline/50">
        <p class="text-sm font-bold text-on-surface">Free Plan</p>
        <p class="text-xs text-on-surface-variant mt-0.5">0 / 2 Devices &middot; 7d Retention</p>
        <RouterLink
          to="/billing"
          class="mt-3 block w-full text-center rounded-lg border border-primary-container text-primary hover:bg-primary/10 py-1.5 text-sm font-semibold transition active:scale-95"
        >
          Upgrade
        </RouterLink>
      </div>
    </aside>

    <!-- Main Area -->
    <div class="flex-1 flex flex-col min-w-0">
      <!-- Top Header -->
      <header class="h-16 bg-surface-container-lowest border-b border-outline-variant/40 dark:border-outline/50 px-6 flex items-center justify-between gap-4 transition-colors">
        <div class="flex items-center gap-3 min-w-0">
          <h1 class="text-lg font-bold text-on-surface truncate">Subang Pond Monitor</h1>

          <button
            type="button"
            class="inline-flex items-center gap-1.5 rounded-md border border-outline-variant/50 dark:border-outline/70 bg-surface-container hover:bg-surface-container-high px-2.5 py-1 text-xs font-medium text-on-surface-variant hover:text-on-surface transition cursor-pointer shrink-0"
          >
            <Pencil class="w-3.5 h-3.5" />
            <span>Edit Name</span>
          </button>

          <span class="inline-flex items-center gap-1.5 rounded-full bg-amber-100/90 dark:bg-amber-400/10 border border-amber-300/70 dark:border-amber-400/30 px-3 py-1 text-xs font-medium text-amber-800 dark:text-warning-amber shrink-0">
            <span class="w-2 h-2 rounded-full bg-amber-500 dark:bg-warning-amber" />
            Awaiting First Signal
          </span>
        </div>

        <div class="flex items-center gap-2.5 shrink-0">
          <ThemeToggle />

          <button
            type="button"
            class="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition cursor-pointer"
            title="Documentation"
          >
            <FileText class="w-4.5 h-4.5" />
          </button>

          <button
            type="button"
            class="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition cursor-pointer"
            title="Notifications"
          >
            <Bell class="w-4.5 h-4.5" />
          </button>

          <!-- Clicking avatar returns to Login for easy placeholder testing -->
          <button
            type="button"
            @click="router.push('/login')"
            title="Return to Login (Placeholder)"
            class="w-8 h-8 rounded-full bg-primary-container hover:opacity-90 text-on-primary font-semibold text-xs flex items-center justify-center transition cursor-pointer active:scale-95"
          >
            RP
          </button>
        </div>
      </header>

      <!-- Route Content (full width) -->
      <main class="flex-1 w-full p-6 lg:p-8">
        <RouterView />
      </main>
    </div>
  </div>
</template>