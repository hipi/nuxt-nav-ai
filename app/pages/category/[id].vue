<template>
  <div class="min-h-[calc(100vh-var(--height-header))] py-8">
    <div class="max-w-[var(--width-layout)] mx-auto px-4 sm:px-6 lg:px-8">
      <!-- 面包屑 -->
      <nav class="flex items-center gap-2 text-sm mb-6">
        <NuxtLink
          to="/"
          class="text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
        >
          首页
        </NuxtLink>
        <Icon name="ri:arrow-right-s-line" class="text-slate-400" size="16" />
        <span class="text-slate-800 dark:text-slate-200 font-medium">{{ category?.name || '分类' }}</span>
      </nav>

      <!-- 加载状态 -->
      <div v-if="pending" class="space-y-6">
        <div class="h-12 bg-slate-200 dark:bg-slate-700 rounded-xl animate-pulse" />
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <div v-for="i in 8" :key="i" class="h-28 bg-slate-100 dark:bg-slate-800 rounded-xl animate-pulse" />
        </div>
      </div>

      <template v-else-if="category">
        <!-- 分类头部 -->
        <div class="mb-8">
          <div class="flex items-center gap-4 mb-4">
            <div
              class="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-3xl"
              :style="{ background: headerGradient }"
            >
              <Icon :name="category.icon || 'ri:folder-3-line'" size="32" />
            </div>
            <div>
              <h1 class="text-3xl font-bold text-slate-800 dark:text-slate-100">
                {{ category.name }}
              </h1>
              <p v-if="category.description" class="text-slate-500 dark:text-slate-400 mt-1">
                {{ category.description }}
              </p>
            </div>
          </div>

          <!-- 子分类标签 -->
          <div v-if="children.length" class="flex flex-wrap gap-2 mt-6">
            <button
              @click="selectedChild = null"
              class="px-4 py-2 text-sm font-medium rounded-full transition-colors"
              :class="!selectedChild 
                ? 'gradient-bg text-white' 
                : 'glass text-slate-600 dark:text-slate-400 hover:bg-white/80 dark:hover:bg-slate-800/80'"
            >
              全部
            </button>
            <button
              v-for="child in children"
              :key="child.id"
              @click="selectedChild = child"
              class="px-4 py-2 text-sm font-medium rounded-full transition-colors"
              :class="selectedChild?.id === child.id 
                ? 'gradient-bg text-white' 
                : 'glass text-slate-600 dark:text-slate-400 hover:bg-white/80 dark:hover:bg-slate-800/80'"
            >
              {{ child.name }}
            </button>
          </div>
        </div>

        <!-- 网址列表 -->
        <div v-if="websites.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <WebsiteCard
            v-for="website in websites"
            :key="website.id"
            :website="website"
          />
        </div>

        <!-- 空状态 -->
        <div v-else class="text-center py-20">
          <Icon name="ri:links-line" size="64" class="text-slate-300 dark:text-slate-600 mx-auto mb-4" />
          <p class="text-slate-500 dark:text-slate-400">暂无网址</p>
        </div>

        <!-- 分页 -->
        <div v-if="pagination.totalPages > 1" class="flex justify-center mt-10">
          <div class="flex items-center gap-2">
            <button
              @click="page--"
              :disabled="page <= 1"
              class="p-2 rounded-lg glass disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/80 dark:hover:bg-slate-800/80 transition-colors"
            >
              <Icon name="ri:arrow-left-line" size="20" />
            </button>
            <span class="px-4 py-2 text-slate-600 dark:text-slate-400">
              {{ page }} / {{ pagination.totalPages }}
            </span>
            <button
              @click="page++"
              :disabled="page >= pagination.totalPages"
              class="p-2 rounded-lg glass disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/80 dark:hover:bg-slate-800/80 transition-colors"
            >
              <Icon name="ri:arrow-right-line" size="20" />
            </button>
          </div>
        </div>
      </template>

      <!-- 分类不存在 -->
      <div v-else class="text-center py-20">
        <Icon name="ri:error-warning-line" size="64" class="text-slate-300 dark:text-slate-600 mx-auto mb-4" />
        <h3 class="text-lg font-medium text-slate-700 dark:text-slate-300 mb-2">分类不存在</h3>
        <NuxtLink
          to="/"
          class="text-indigo-600 dark:text-indigo-400 hover:underline"
        >
          返回首页
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
const route = useRoute()
const categoryId = route.params.id

const { fetchWebsites } = useWebsites()
const { flatCategories } = useCategories()

const category = ref(null)
const children = ref([])
const websites = ref([])
const pagination = ref({ page: 1, totalPages: 1 })
const pending = ref(true)
const page = ref(1)
const selectedChild = ref(null)

// 加载分类数据
const loadCategory = () => {
  const cat = flatCategories.value?.find(c => c.id === categoryId)
  if (cat) {
    category.value = cat
    // 获取子分类
    children.value = flatCategories.value?.filter(c => c.parent_id === categoryId) || []
  }
}

// 加载网址
const loadWebsites = async () => {
  pending.value = true
  try {
    const categoryIdToUse = selectedChild.value?.id || categoryId
    const result = await fetchWebsites({
      category_id: categoryIdToUse,
      page: page.value,
      limit: 24,
      visible: true
    })
    websites.value = result.data || []
    pagination.value = result.pagination
  } finally {
    pending.value = false
  }
}

// 监听页码变化
watch(page, () => {
  loadWebsites()
})

// 监听子分类选择
watch(selectedChild, () => {
  page.value = 1
  loadWebsites()
})

// 渐变色
const gradients = [
  'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
  'linear-gradient(135deg, #3B82F6 0%, #06B6D4 100%)',
  'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)',
  'linear-gradient(135deg, #10B981 0%, #3B82F6 100%)',
]

const headerGradient = computed(() => {
  const index = category.value?.name?.length % gradients.length || 0
  return gradients[index]
})

// SEO
useHead(() => ({
  title: category.value ? `${category.value.name} - NavSite` : '分类 - NavSite',
  meta: [
    { name: 'description', content: category.value?.description || '浏览分类下的优质网址' }
  ]
}))

// 初始化
onMounted(() => {
  loadCategory()
  loadWebsites()
})

// 监听分类数据变化
watch(() => flatCategories.value, () => {
  loadCategory()
}, { immediate: true })
</script>
