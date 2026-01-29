<template>
  <button
    @click="toggleTheme"
    class="relative w-10 h-10 flex items-center justify-center rounded-xl transition-all duration-300 hover:bg-slate-100 dark:hover:bg-slate-800"
    :title="isDark ? '切换到浅色模式' : '切换到深色模式'"
  >
    <!-- 太阳图标 -->
    <Icon
      name="ri:sun-line"
      class="absolute transition-all duration-300"
      :class="isDark ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'"
      size="20"
    />
    <!-- 月亮图标 -->
    <Icon
      name="ri:moon-line"
      class="absolute transition-all duration-300"
      :class="isDark ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'"
      size="20"
    />
  </button>
</template>

<script setup>
const colorMode = useColorMode()

const isDark = computed(() => colorMode.value === 'dark')

const toggleTheme = () => {
  colorMode.preference = isDark.value ? 'light' : 'dark'
}
</script>
