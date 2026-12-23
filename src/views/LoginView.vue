<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Lock, Eye, EyeOff } from 'lucide-vue-next'
import MqtifyLogo from '@/components/MqtifyLogo.vue'
import ThemeToggle from '@/components/ThemeToggle.vue'

const router = useRouter()

// Hardcoded placeholder credentials
const DEMO_EMAIL = 'admin@mqtify.io'
const DEMO_PASS = 'admin123'

const mode = ref('login') // 'login' | 'signup'
const email = ref(DEMO_EMAIL)
const password = ref(DEMO_PASS)
const confirmPassword = ref('')
const agreeTerms = ref(false)
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const errorMsg = ref('')

function switchMode(nextMode) {
  mode.value = nextMode
  errorMsg.value = ''
}

function handleSubmit() {
  errorMsg.value = ''

  if (mode.value === 'login') {
    if (email.value.trim() === DEMO_EMAIL && password.value === DEMO_PASS) {
      router.push('/dashboard')
    } else {
      errorMsg.value = `Use placeholder credentials: ${DEMO_EMAIL} / ${DEMO_PASS}`
    }
    return
  }

  // Placeholder Sign Up goes straight to dashboard
  router.push('/dashboard')
}

function handleGooglePlaceholder() {
  router.push('/dashboard')
}
</script>

<template>
  <div class="relative min-h-screen w-full overflow-hidden bg-background text-on-surface flex items-center justify-center p-4 transition-colors">
    <!-- Top-right theme switcher -->
    <div class="absolute top-5 right-5 z-20">
      <ThemeToggle />
    </div>

    <!-- Adaptive radial glow (Cobalt in light, Emerald in dark) -->
    <div
      class="pointer-events-none absolute inset-0"
      style="background: radial-gradient(circle at 50% 48%, rgb(var(--rgb-primary-container) / 0.14) 0%, transparent 55%);"
    />

    <!-- Subtle decorative circuit lines (top-right) -->
    <svg class="pointer-events-none absolute top-0 right-0 w-96 h-96 text-outline-variant/40 dark:text-outline/50" viewBox="0 0 320 320" fill="none">
      <path d="M320 60 H230 L200 90 H140" stroke="currentColor" stroke-width="1.5" />
      <path d="M260 0 V120 L220 160 H160" stroke="currentColor" stroke-width="1.5" />
      <path d="M320 190 H250 L220 160" stroke="currentColor" stroke-width="1.5" />
      <circle cx="140" cy="90" r="3.5" fill="currentColor" />
      <circle cx="160" cy="160" r="3.5" fill="currentColor" />
      <circle cx="220" cy="160" r="4" fill="currentColor" />
    </svg>

    <!-- Subtle decorative circuit lines (bottom-left) -->
    <svg class="pointer-events-none absolute bottom-0 left-0 w-96 h-96 text-outline-variant/40 dark:text-outline/50" viewBox="0 0 320 320" fill="none">
      <path d="M0 240 H90 L130 200 H190" stroke="currentColor" stroke-width="1.5" />
      <path d="M70 320 V220 L110 180 V120" stroke="currentColor" stroke-width="1.5" />
      <circle cx="190" cy="200" r="3.5" fill="currentColor" />
      <circle cx="110" cy="120" r="3.5" fill="currentColor" />
      <circle cx="90" cy="240" r="4" fill="currentColor" />
    </svg>

    <!-- Auth Card -->
    <div class="relative z-10 w-full max-w-[430px] rounded-2xl bg-surface-container-lowest/95 backdrop-blur border border-outline-variant/40 dark:border-outline/60 shadow-xl px-7 py-8 transition-colors">
      <!-- Brand Header -->
      <div class="flex flex-col items-center">
        <MqtifyLogo :show-console="true" />
        <div class="mt-3 inline-flex items-center gap-1.5 rounded-full bg-primary/10 border border-primary/20 px-3 py-1 text-xs font-medium text-primary">
          <Lock class="w-3.5 h-3.5" />
          <span>Secure Cloud Access</span>
        </div>
      </div>

      <!-- Segmented Tabs -->
      <div class="mt-6 grid grid-cols-2 rounded-xl bg-surface-container p-1 border border-outline-variant/30 dark:border-outline/40">
        <button
          type="button"
          @click="switchMode('signup')"
          :class="[
            'py-2 text-sm font-semibold rounded-lg transition cursor-pointer',
            mode === 'signup'
              ? 'bg-primary-container text-on-primary shadow-xs'
              : 'text-on-surface-variant hover:text-on-surface',
          ]"
        >
          Sign Up
        </button>
        <button
          type="button"
          @click="switchMode('login')"
          :class="[
            'py-2 text-sm font-semibold rounded-lg transition cursor-pointer',
            mode === 'login'
              ? 'bg-primary-container text-on-primary shadow-xs'
              : 'text-on-surface-variant hover:text-on-surface',
          ]"
        >
          Log In
        </button>
      </div>

      <!-- Form -->
      <form class="mt-5 space-y-3.5" @submit.prevent="handleSubmit">
        <p class="text-xs font-medium text-on-surface-variant">
          {{ mode === 'login' ? 'Sign in to your account' : 'Create your account' }}
        </p>

        <div>
          <input
            v-model="email"
            type="email"
            required
            placeholder="Email address"
            class="w-full rounded-lg border border-outline-variant/50 dark:border-outline/70 bg-surface-container-low px-3.5 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary-container focus:outline-none focus:ring-2 focus:ring-primary-container/20 transition"
          />
        </div>

        <div class="relative">
          <input
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            required
            placeholder="Password"
            class="w-full rounded-lg border border-outline-variant/50 dark:border-outline/70 bg-surface-container-low px-3.5 py-2.5 pr-10 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary-container focus:outline-none focus:ring-2 focus:ring-primary-container/20 transition"
          />
          <button
            type="button"
            @click="showPassword = !showPassword"
            class="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface cursor-pointer"
            aria-label="Toggle password visibility"
          >
            <EyeOff v-if="showPassword" class="w-4 h-4" />
            <Eye v-else class="w-4 h-4" />
          </button>
        </div>

        <div v-if="mode === 'signup'" class="relative">
          <input
            v-model="confirmPassword"
            :type="showConfirmPassword ? 'text' : 'password'"
            placeholder="Confirm Password"
            class="w-full rounded-lg border border-outline-variant/50 dark:border-outline/70 bg-surface-container-low px-3.5 py-2.5 pr-10 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary-container focus:outline-none focus:ring-2 focus:ring-primary-container/20 transition"
          />
          <button
            type="button"
            @click="showConfirmPassword = !showConfirmPassword"
            class="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface cursor-pointer"
            aria-label="Toggle confirm password visibility"
          >
            <EyeOff v-if="showConfirmPassword" class="w-4 h-4" />
            <Eye v-else class="w-4 h-4" />
          </button>
        </div>

        <label v-if="mode === 'signup'" class="flex items-center gap-2 text-xs text-on-surface-variant cursor-pointer pt-0.5">
          <input
            v-model="agreeTerms"
            type="checkbox"
            class="h-4 w-4 rounded border-outline-variant accent-[rgb(var(--rgb-primary-container))]"
          />
          <span>
            I agree to the
            <a href="#" class="text-primary hover:underline">Terms of Service</a>
            and
            <a href="#" class="text-primary hover:underline">Privacy Policy</a>
          </span>
        </label>

        <!-- Error / Demo hint -->
        <p v-if="errorMsg" class="text-xs text-on-error-container bg-error-container border border-error/40 rounded-lg px-3 py-2">
          {{ errorMsg }}
        </p>

        <button
          type="submit"
          class="w-full rounded-lg bg-primary-container hover:opacity-95 active:scale-95 text-on-primary font-semibold py-2.5 text-sm shadow-sm transition cursor-pointer"
        >
          {{ mode === 'login' ? 'Log In' : 'Create Account' }}
        </button>
      </form>

      <!-- Divider -->
      <div class="my-5 flex items-center gap-3">
        <div class="h-px flex-1 bg-outline-variant/40 dark:bg-outline/50" />
        <span class="text-xs text-on-surface-variant">
          {{ mode === 'login' ? 'or log in with' : 'or sign up with' }}
        </span>
        <div class="h-px flex-1 bg-outline-variant/40 dark:bg-outline/50" />
      </div>

      <!-- Google Placeholder Button -->
      <button
        type="button"
        @click="handleGooglePlaceholder"
        class="w-full flex items-center justify-center gap-2.5 rounded-lg border border-outline-variant/50 dark:border-outline/70 bg-surface-container-low hover:bg-surface-container-high py-2.5 text-sm font-medium text-on-surface transition cursor-pointer active:scale-95"
      >
        <svg class="w-4 h-4" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64Z" />
          <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.87-3a7.17 7.17 0 0 1-10.67-3.77H1.41v3.09A12 12 0 0 0 12 24Z" />
          <path fill="#FBBC05" d="M5.41 14.32a7.21 7.21 0 0 1 0-4.64V6.59H1.41a12 12 0 0 0 0 10.82l4-3.09Z" />
          <path fill="#EA4335" d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.41 6.59l4 3.09A7.16 7.16 0 0 1 12 4.75Z" />
        </svg>
        <span>{{ mode === 'login' ? 'Log in with Google' : 'Sign up with Google' }}</span>
      </button>

      <!-- Footer Links -->
      <div class="mt-5 text-center space-y-1.5">
        <p class="text-xs text-on-surface-variant">Get instant access to your Free Plan workspace</p>
        <p class="text-xs text-on-surface-variant">
          <template v-if="mode === 'login'">
            Don't have an account?
            <button type="button" @click="switchMode('signup')" class="text-primary font-medium hover:underline cursor-pointer">
              Sign up
            </button>
          </template>
          <template v-else>
            Already have an account?
            <button type="button" @click="switchMode('login')" class="text-primary font-medium hover:underline cursor-pointer">
              Log in
            </button>
          </template>
        </p>
      </div>
    </div>
  </div>
</template>