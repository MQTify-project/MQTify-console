import { ref } from 'vue'

const STORAGE_KEY = 'mqtify-theme'
const isDark = ref(
  typeof document !== 'undefined'
    ? document.documentElement.classList.contains('dark')
    : false,
)

function applyTheme(dark) {
  isDark.value = dark
  document.documentElement.classList.toggle('dark', dark)
  localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light')
}

export function useTheme() {
  function toggleTheme() {
    applyTheme(!isDark.value)
  }

  return {
    isDark,
    toggleTheme,
    setDark: applyTheme,
  }
}