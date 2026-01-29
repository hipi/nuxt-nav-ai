<template>
  <section class="mb-10">
    <!-- 分类标题 -->
    <div class="flex items-center justify-between mb-5">
      <div class="flex items-center gap-3">
        <div
          class="w-10 h-10 flex items-center justify-center rounded-xl text-white"
          :style="{ background: headerGradient }"
        >
          <Icon :name="category.icon || 'ri:folder-3-line'" size="20" />
        </div>
        <div>
          <h2 class="text-xl font-bold text-slate-800 dark:text-slate-100">
            {{ category.name }}
          </h2>
          <p v-if="category.description" class="text-sm text-slate-500 dark:text-slate-400">
            {{ category.description }}
          </p>
        </div>
      </div>
      
      <!-- 查看更多 -->
      <NuxtLink
        v-if="showViewMore"
        :to="`/category/${category.id}`"
        class="group flex items-center gap-1 px-4 py-2 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition-colors"
      >
        查看更多
        <Icon
          name="ri:arrow-right-line"
          class="group-hover:translate-x-1 transition-transform"
          size="16"
        />
      </NuxtLink>
    </div>

    <!-- 网址网格 -->
    <div v-if="websites.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      <WebsiteCard
        v-for="website in displayWebsites"
        :key="website.id"
        :website="website"
      />
    </div>
    
    <!-- 空状态 -->
    <div
      v-else
      class="py-12 text-center rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-dashed border-slate-200 dark:border-slate-700"
    >
      <Icon name="ri:links-line" size="48" class="text-slate-300 dark:text-slate-600 mx-auto mb-3" />
      <p class="text-slate-400 dark:text-slate-500">该分类暂无网址</p>
    </div>

    <!-- 显示更多遮罩 -->
    <div
      v-if="hasMore"
      class="relative mt-4 h-16 -mt-16 pointer-events-none"
    >
      <div class="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)] to-transparent" />
    </div>
  </section>
</template>

<script setup>
const props = defineProps({
  category: {
    type: Object,
    required: true
  },
  maxDisplay: {
    type: Number,
    default: 24
  },
  showViewMore: {
    type: Boolean,
    default: true
  }
})

const { fetchWebsitesByCategory } = useWebsites()

const websites = ref([])
const loading = ref(false)

// 加载网址数据
const loadWebsites = async () => {
  loading.value = true
  try {
    // 如果显示"查看更多"，则多获取一个用于判断是否有更多
    const limit = props.showViewMore ? props.maxDisplay + 1 : props.maxDisplay
    websites.value = await fetchWebsitesByCategory(props.category.id, limit)
  } finally {
    loading.value = false
  }
}

// 显示的网址（限制数量）
const displayWebsites = computed(() => {
  return websites.value.slice(0, props.maxDisplay)
})

// 是否有更多
const hasMore = computed(() => {
  return websites.value.length > props.maxDisplay
})

// 渐变色
const gradients = [
  'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
  'linear-gradient(135deg, #3B82F6 0%, #06B6D4 100%)',
  'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)',
  'linear-gradient(135deg, #10B981 0%, #3B82F6 100%)',
  'linear-gradient(135deg, #F59E0B 0%, #EF4444 100%)',
]

const headerGradient = computed(() => {
  const index = props.category.name?.length % gradients.length || 0
  return gradients[index]
})

onMounted(() => {
  loadWebsites()
})
</script>
