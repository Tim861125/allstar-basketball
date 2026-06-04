import { defineStore } from 'pinia'

export const useUiStore = defineStore('ui', () => {
  // VueUse useColorMode 會在 <html> 切換 .dark class，對應 Tailwind 暗色
  const colorMode = useColorMode({
    storageKey: 'allstar-color-mode',
  })

  const isDark = computed(() => colorMode.value === 'dark')

  function toggleDark() {
    colorMode.value = colorMode.value === 'dark' ? 'light' : 'dark'
  }

  const mobileMenuOpen = ref(false)

  return { colorMode, isDark, toggleDark, mobileMenuOpen }
})
