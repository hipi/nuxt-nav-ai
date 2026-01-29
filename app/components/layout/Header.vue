<template>
  <header class="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10 dark:border-slate-700/50">
    <div class="max-w-[var(--width-layout)] mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-[var(--height-header)]">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-3 group">
          <div class="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center text-white shadow-lg shadow-indigo-500/30 group-hover:scale-105 transition-transform">
            <Icon name="ri:compass-3-line" size="24" />
          </div>
          <span class="text-xl font-bold gradient-text hidden sm:block">NavSite</span>
        </NuxtLink>

        <!-- 搜索框 -->
        <div class="flex-1 max-w-xl mx-8 hidden md:block">
          <UiSearchInput
            v-model="searchQuery"
            placeholder="搜索网址、工具、资源..."
            @search="handleSearch"
            @clear="clearSearch"
          />
        </div>

        <!-- 右侧操作 -->
        <div class="flex items-center gap-2">
          <!-- 移动端搜索按钮 -->
          <button
            @click="showMobileSearch = true"
            class="md:hidden w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <Icon name="ri:search-line" size="20" />
          </button>

          <!-- 主题切换 -->
          <UiThemeToggle />

          <!-- 管理后台入口 -->
          <NuxtLink
            to="/admin"
            class="hidden sm:flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
          >
            <Icon name="ri:settings-3-line" size="18" />
            <span>管理</span>
          </NuxtLink>
        </div>
      </div>
    </div>

    <!-- 移动端搜索弹窗 -->
    <Teleport to="body">
      <div
        v-if="showMobileSearch"
        class="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm md:hidden"
        @click="showMobileSearch = false"
      >
        <div
          class="absolute top-4 left-4 right-4 p-4 glass-card"
          @click.stop
        >
          <UiSearchInput
            ref="mobileSearchRef"
            v-model="searchQuery"
            placeholder="搜索网址..."
            @search="handleMobileSearch"
          />
        </div>
      </div>
    </Teleport>

    <!-- 搜索结果下拉 -->
    <div
      v-if="searchResults.length > 0 && searchQuery"
      class="absolute top-full left-0 right-0 mt-2 mx-4 sm:mx-auto max-w-2xl glass-card max-h-96 overflow-y-auto"
    >
      <div class="p-2">
        <div
          v-for="website in searchResults"
          :key="website.id"
          class="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-colors"
          @click="goToWebsite(website)"
        >
          <div class="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center text-white font-bold">
            {{ website.title?.charAt(0)?.toUpperCase() }}
          </div>
          <div class="flex-1 min-w-0">
            <div class="font-medium text-slate-800 dark:text-slate-100 truncate">{{ website.title }}</div>
            <div class="text-sm text-slate-500 dark:text-slate-400 truncate">{{ website.description }}</div>
          </div>
          <Icon name="ri:arrow-right-line" class="text-slate-400" size="16" />
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
const router = useRouter()
const { searchQuery, searchResults, isSearching, performSearch, clearSearch } = useSearch()

const showMobileSearch = ref(false)
const mobileSearchRef = ref(null)

// 处理搜索
const handleSearch = () => {
  if (searchQuery.value.trim()) {
    router.push(`/search?q=${encodeURIComponent(searchQuery.value.trim())}`)
    clearSearch()
  }
}

// 移动端搜索
const handleMobileSearch = () => {
  handleSearch()
  showMobileSearch.value = false
}

// 跳转到网址详情
const goToWebsite = (website) => {
  router.push(`/website/${website.id}`)
  clearSearch()
  showMobileSearch.value = false
}

// 自动聚焦移动端搜索
watch(showMobileSearch, (show) => {
  if (show) {
    nextTick(() => {
      mobileSearchRef.value?.focus()
    })
  }
})
</script>
