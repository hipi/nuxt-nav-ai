export function useSearch() {
  const searchQuery = ref('')
  const searchResults = ref([])
  const isSearching = ref(false)
  const searchHistory = useLocalStorage('search-history', [])

  // 执行搜索
  const performSearch = async (query) => {
    if (!query || query.trim().length === 0) {
      searchResults.value = []
      return
    }

    isSearching.value = true
    try {
      const result = await $fetch('/api/websites', {
        params: {
          search: query.trim(),
          limit: 50,
          visible: true
        }
      })
      searchResults.value = result.data || []
      
      // 添加到搜索历史
      addToHistory(query.trim())
    } catch (error) {
      console.error('搜索失败:', error)
      searchResults.value = []
    } finally {
      isSearching.value = false
    }
  }

  // 防抖搜索
  const debouncedSearch = useDebounceFn(performSearch, 300)

  // 监听搜索词变化
  watch(searchQuery, (newQuery) => {
    debouncedSearch(newQuery)
  })

  // 添加到搜索历史
  const addToHistory = (query) => {
    if (!searchHistory.value.includes(query)) {
      searchHistory.value.unshift(query)
      // 最多保存10条
      if (searchHistory.value.length > 10) {
        searchHistory.value = searchHistory.value.slice(0, 10)
      }
    }
  }

  // 清除搜索历史
  const clearHistory = () => {
    searchHistory.value = []
  }

  // 从历史中搜索
  const searchFromHistory = (query) => {
    searchQuery.value = query
    performSearch(query)
  }

  // 清除当前搜索
  const clearSearch = () => {
    searchQuery.value = ''
    searchResults.value = []
  }

  return {
    searchQuery,
    searchResults,
    isSearching,
    searchHistory,
    performSearch,
    clearSearch,
    clearHistory,
    searchFromHistory
  }
}
