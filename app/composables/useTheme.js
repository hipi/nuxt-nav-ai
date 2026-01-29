export function useTheme() {
  const colorMode = useColorMode()
  
  const isDark = computed(() => colorMode.value === 'dark')
  const isLight = computed(() => colorMode.value === 'light')
  
  const toggleTheme = () => {
    colorMode.preference = isDark.value ? 'light' : 'dark'
  }
  
  const setTheme = (theme) => {
    colorMode.preference = theme
  }
  
  return {
    colorMode,
    isDark,
    isLight,
    toggleTheme,
    setTheme
  }
}
