import { computed, ref } from 'vue'

type Theme = 'light' | 'dark'
const theme = ref<Theme>('light')
let initialized = false

function initialTheme(): Theme {
  if (typeof window === 'undefined' || typeof document === 'undefined') return 'light'
  const saved = window.localStorage.getItem('theme')
  if (saved === 'dark' || saved === 'light') return saved
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function applyTheme(value: Theme, persist = true) {
  theme.value = value
  if (typeof document !== 'undefined') document.documentElement.classList.toggle('dark', value === 'dark')
  if (persist && typeof window !== 'undefined') window.localStorage.setItem('theme', value)
}

export function useTheme() {
  if (!initialized) {
    applyTheme(initialTheme(), false)
    initialized = true
  }
  return {
    theme,
    isDark: computed(() => theme.value === 'dark'),
    setTheme: (value: Theme) => applyTheme(value),
    toggleTheme: () => applyTheme(theme.value === 'dark' ? 'light' : 'dark'),
  }
}
