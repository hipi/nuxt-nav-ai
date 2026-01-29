<template>
  <div class="min-h-[calc(100vh-var(--height-header))]">
    <!-- Hero 区域 -->
    <section class="relative py-16 sm:py-24 overflow-hidden">
      <!-- 背景装饰 -->
      <div class="absolute inset-0 overflow-hidden">
        <div class="absolute -top-1/2 -left-1/4 w-[800px] h-[800px] rounded-full bg-indigo-500/10 blur-3xl" />
        <div class="absolute -bottom-1/2 -right-1/4 w-[600px] h-[600px] rounded-full bg-purple-500/10 blur-3xl" />
      </div>

      <div class="relative max-w-[var(--width-layout)] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
          <span class="gradient-text">发现优质网址</span>
        </h1>
        <p class="text-lg sm:text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
          精心收录各类实用工具、学习资源、设计灵感，让上网更高效
        </p>
        
        <!-- 快捷搜索 -->
        <div class="max-w-xl mx-auto mb-12">
          <UiSearchInput
            v-model="searchQuery"
            placeholder="搜索你需要的工具或资源..."
            @search="handleSearch"
          />
        </div>

        <!-- 热门分类快捷入口 -->
        <div v-if="parentCategories.length" class="flex flex-wrap justify-center gap-3">
          <NuxtLink
            v-for="cat in parentCategories.slice(0, 8)"
            :key="cat.id"
            :to="`/category/${cat.id}`"
            class="px-4 py-2 text-sm font-medium rounded-full glass hover:bg-white/80 dark:hover:bg-slate-800/80 transition-colors"
          >
            {{ cat.name }}
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 分类网址区 -->
    <section class="py-12">
      <div class="max-w-[var(--width-layout)] mx-auto px-4 sm:px-6 lg:px-8">
        <!-- 加载状态 -->
        <div v-if="pending" class="space-y-10">
          <div v-for="i in 3" :key="i" class="animate-pulse">
            <div class="flex items-center gap-3 mb-5">
              <div class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-xl" />
              <div class="h-6 bg-slate-200 dark:bg-slate-700 rounded w-32" />
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              <div v-for="j in 4" :key="j" class="h-28 bg-slate-100 dark:bg-slate-800 rounded-xl" />
            </div>
          </div>
        </div>

        <!-- 大分类列表 -->
        <div v-else-if="parentCategoriesWithChildren.length">
          <ParentCategorySection
            v-for="item in parentCategoriesWithChildren"
            :key="item.parent.id"
            :parent="item.parent"
            :children="item.children"
            :max-display="24"
          />
        </div>

        <!-- 空状态 -->
        <div v-else class="text-center py-20">
          <Icon name="ri:folder-open-line" size="64" class="text-slate-300 dark:text-slate-600 mx-auto mb-4" />
          <h3 class="text-lg font-medium text-slate-700 dark:text-slate-300 mb-2">暂无分类数据</h3>
          <p class="text-slate-500 dark:text-slate-400 mb-6">请先添加分类和网址</p>
          <NuxtLink
            to="/admin"
            class="inline-flex items-center gap-2 px-6 py-3 gradient-bg text-white font-medium rounded-xl shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 transition-all"
          >
            <Icon name="ri:add-line" size="18" />
            去添加
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
// SEO
useHead({
  title: 'NavSite - 发现优质网址导航',
  meta: [
    { name: 'description', content: '精心收录各类实用工具、学习资源、设计灵感的网址导航站' }
  ]
})

const router = useRouter()
const { categories, parentCategories, pending } = useCategories()
const { searchQuery } = useSearch()

// 大分类及其子分类列表
const parentCategoriesWithChildren = computed(() => {
  if (!parentCategories.value) return []

  return parentCategories.value.map(parent => {
    // 从 categories 树形结构中找到该父分类的子分类
    const categoryTree = categories.value?.find(c => c.id === parent.id)
    return {
      parent,
      children: categoryTree?.children || []
    }
  }).filter(item => item.children.length > 0) // 只显示有子分类的大分类
})

// 处理搜索
const handleSearch = () => {
  if (searchQuery.value.trim()) {
    router.push(`/search?q=${encodeURIComponent(searchQuery.value.trim())}`)
  }
}
</script>
