<script setup>
import { Check, ArrowRight, Activity } from 'lucide-vue-next'
import StatCard from '@/components/StatCard.vue'
</script>

<template>
  <div class="w-full space-y-6">
    <!-- Breadcrumb -->
    <div class="text-sm text-on-surface-variant flex items-center gap-2">
      <span>Overview</span>
      <span class="text-outline-variant">/</span>
      <span class="text-on-surface font-medium">Dashboard</span>
    </div>

    <!-- Full-Width Onboarding Checklist Card -->
    <section class="w-full bg-surface-container-lowest border border-outline-variant/40 dark:border-outline/50 rounded-2xl p-6 lg:p-7 transition-colors">
      <h2 class="text-base font-bold text-on-surface mb-4">
        Get Started with Subang Pond Monitor (1 of 3 Complete)
      </h2>

      <div class="space-y-3">
        <!-- Step 1: Completed -->
        <div class="rounded-xl bg-emerald-500/10 border border-emerald-500/30 px-4 py-3.5 flex items-center gap-3">
          <span class="w-6 h-6 rounded-full bg-[#10b981] text-white dark:text-[#06160f] flex items-center justify-center shrink-0">
            <Check class="w-3.5 h-3.5 stroke-[2.8]" />
          </span>
          <span class="text-sm font-medium text-emerald-700 dark:text-emerald-300">
            1. Name your first dashboard &mdash; Completed
          </span>
        </div>

        <!-- Step 2: Active / Featured -->
        <div class="rounded-xl bg-primary/10 border-2 border-primary-container shadow-xl shadow-primary-container/10 ring-2 ring-primary-container/15 px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <span class="w-6 h-6 rounded-full bg-primary-fixed text-on-primary-fixed border border-primary/20 text-xs font-bold flex items-center justify-center shrink-0">
              2
            </span>
            <span class="text-sm font-semibold text-on-surface">
              2. Generate MQTT credentials in Broker Hub
            </span>
          </div>

          <RouterLink
            to="/broker-hub"
            class="inline-flex items-center gap-1.5 rounded-lg bg-primary-container hover:opacity-95 active:scale-95 text-on-primary text-sm font-semibold px-4 py-2 transition shrink-0"
          >
            <span>Go to Broker Hub</span>
            <ArrowRight class="w-4 h-4" />
          </RouterLink>
        </div>

        <!-- Step 3: Pending -->
        <div class="rounded-xl bg-surface-container border border-outline-variant/40 dark:border-outline/40 px-4 py-3.5 flex items-center gap-3">
          <span class="w-6 h-6 rounded-full bg-surface-container-highest text-on-surface-variant text-xs font-semibold flex items-center justify-center shrink-0">
            3
          </span>
          <span class="text-sm text-on-surface-variant">
            3. Send your first test telemetry signal
          </span>
        </div>
      </div>
    </section>

    <!-- Full-Width KPI Stat Cards -->
    <section class="w-full grid grid-cols-1 md:grid-cols-3 gap-5">
      <StatCard
        label="Connected Devices"
        value="0 / 2"
        subtext="No active connections"
      >
        <template #icon>
          <svg class="w-10 h-10" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="15" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" />
          </svg>
        </template>
      </StatCard>

      <StatCard
        label="Messages / Sec"
        value="0"
        subtext="Awaiting MQTT packets"
      >
        <template #icon>
          <Activity class="w-9 h-9 stroke-[1.75]" />
        </template>
      </StatCard>

      <StatCard
        label="Storage Used"
        value="0 B"
        subtext="Not provisioned yet"
      >
        <template #icon>
          <svg class="w-10 h-10" viewBox="0 0 40 40" fill="none">
            <ellipse cx="20" cy="11" rx="11" ry="4" stroke="currentColor" stroke-width="1.8" stroke-dasharray="3 3" />
            <path d="M9 11 L12 29 C12 31.2 15.6 33 20 33 C24.4 33 28 31.2 28 29 L31 11" stroke="currentColor" stroke-width="1.8" stroke-dasharray="3 3" />
            <path d="M10.5 20 C13 22 27 22 29.5 20" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 3" />
          </svg>
        </template>
      </StatCard>
    </section>
  </div>
</template>