<template>
  <div class="min-h-[calc(100vh-var(--height-header))] py-8">
    <div class="max-w-[var(--width-layout)] mx-auto px-4 sm:px-6 lg:px-8">
      <!-- 搜索头部 -->
      <div class="text-center mb-10">
        <h1 class="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">
          搜索结果
        </h1>
        <div class="max-w-xl mx-auto">
          <UiSearchInput
            v-model="searchQuery"
            placeholder="输入关键词搜索..."
            @search="handleSearch"
          />
        </div>
        <p v-if="searchQuery" class="mt-4 text-slate-500 dark:text-slate-400">
          "{{ searchQuery }}" 的搜索结果
          <span v-if="!isSearching">({{ websites.length }} 个)</span>
        </p>
      </div>

      <!-- 加载状态 -->
      <div v-if="isSearching" class="flex justify-center py-20">
        <Icon name="ri:loader-4-line" class="animate-spin text-indigo-500" size="48" />
      </div>

      <!-- 搜索结果 -->
      <div v-else-if="searchQuery">
        <div v-if="websites.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <WebsiteCard
            v-for="website in websites"
            :key="website.id"
            :website="website"
          />
        </div>

        <!-- 无结果 -->
        <div v-else class="text-center py-20">
          <Icon name="ri:search-line" size="64" class="text-slate-300 dark:text-slate-600 mx-auto mb-4" />
          <h3 class="text-lg font-medium text-slate-700 dark:text-slate-300 mb-2">未找到相关结果</h3>
          <p class="text-slate-500 dark:text-slate-400 mb-6">换个关键词试试</p>
          <button
            @click="clearSearch"
            class="px-6 py-3 gradient-bg text-white font-medium rounded-xl"
          >
            清除搜索
          </button>
        </div>
      </div>

      <!-- 搜索历史 -->
      <div v-else-if="searchHistory.length" class="max-w-xl mx-auto">
        <h3 class="text-lg font-medium text-slate-700 dark:text-slate-300 mb-4">搜索历史</h3>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="history in searchHistory"
            :key="history"
            @click="searchFromHistory(history)"
            class="px-4 py-2 text-sm rounded-full glass hover:bg-white/80 dark:hover:bg-slate-800/80 transition-colors"
          >
            {{ history }}
          </button>
          <button
            @click="clearHistory"
            class="px-4 py-2 text-sm rounded-full text-slate-500 dark:text-slate-400 hover:text-red-500 transition-colors"
          >
            清除历史
          </button>
        </div>
      </div>

      <!-- 热门推荐 -->
      <div v-else class="max-w-xl mx-auto">
        <h3 class="text-lg font-medium text-slate-700 dark:text-slate-300 mb-4">热门推荐</h3>
        <div class="flex flex-wrap gap-2">
          <NuxtLink
            v-for="tag in hotTags"
            :key="tag"
            :to="`/search?q=${encodeURIComponent(tag)}`"
            class="px-4 py-2 text-sm rounded-full glass hover:bg-white/80 dark:hover:bg-slate-800/80 transition-colors"
          >
            {{ tag }}
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const route = useRoute()
const router = useRouter()

const { searchQuery, searchResults, isSearching, performSearch, clearSearch, searchHistory, clearHistory, searchFromHistory } = useSearch()
const { fetchWebsites } = useWebsites()

const websites = ref([])

// 热门标签
const hotTags = ['设计工具', '开发框架', '在线学习', '效率工具', 'AI工具', '图片素材', '字体资源']

// 处理搜索
const handleSearch = async () => {
  if (!searchQuery.value.trim()) return
  
  // 更新 URL
  router.replace({ query: { q: searchQuery.value } })
  
  // 执行搜索
  const result = await fetchWebsites({
    search: searchQuery.value.trim(),
    limit: 100,
    visible: true
  })
  websites.value = result.data || []
}

// 从 URL 初始化搜索
onMounted(() => {
  const q = route.query.q
  if (q) {
    searchQuery.value = q
    handleSearch()
  }
})

// SEO
useHead({
  title: '搜索 - NavSite',
  meta: [
    { name: 'description', content: '搜索网址导航中的工具和资源' }
  ]
})
</script>
