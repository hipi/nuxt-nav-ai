<template>
  <div class="mb-12">
    <!-- 大分类标题 -->
    <div class="flex items-center gap-3 mb-4">
      <div
        class="w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl"
        :style="{ background: gradientBg }"
      >
        <Icon :name="parent.icon || 'ri:folder-3-line'" size="24" />
      </div>
      <div>
        <h2 class="text-xl font-bold text-slate-800 dark:text-slate-100">
          {{ parent.name }}
        </h2>
        <p v-if="parent.description" class="text-sm text-slate-500 dark:text-slate-400">
          {{ parent.description }}
        </p>
      </div>
    </div>

    <!-- 子分类标签切换 -->
    <div v-if="children.length > 1" class="flex flex-wrap gap-2 mb-6">
      <button
        v-for="child in children"
        :key="child.id"
        @click="selectedChildId = child.id"
        class="px-4 py-2 text-sm font-medium rounded-lg transition-all"
        :class="selectedChildId === child.id
          ? 'gradient-bg text-white shadow-lg shadow-indigo-500/30'
          : 'glass text-slate-600 dark:text-slate-400 hover:bg-white/80 dark:hover:bg-slate-800/80'"
      >
        {{ child.name }}
      </button>
    </div>

    <!-- 子分类名称（只有一个时显示） -->
    <div v-else-if="children.length === 1" class="mb-4">
      <span class="text-sm text-slate-500 dark:text-slate-400">
        {{ children[0].name }}
      </span>
    </div>

    <!-- 网址列表 -->
    <div v-if="websites.length" class="space-y-4">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <WebsiteCard
          v-for="website in displayedWebsites"
          :key="website.id"
          :website="website"
        />
      </div>

      <!-- 查看更多 -->
      <div v-if="websites.length > maxDisplay" class="text-center mt-6">
        <NuxtLink
          :to="`/category/${selectedChildId}`"
          class="inline-flex items-center gap-2 px-6 py-2.5 glass text-slate-600 dark:text-slate-400 text-sm font-medium rounded-xl hover:bg-white/80 dark:hover:bg-slate-800/80 transition-all"
        >
          查看更多
          <Icon name="ri:arrow-right-line" size="16" />
        </NuxtLink>
      </div>
    </div>

    <!-- 空状态 -->
    <div v-else class="py-12 text-center glass-card rounded-xl">
      <Icon name="ri:folder-open-line" size="48" class="text-slate-300 dark:text-slate-600 mx-auto mb-3" />
      <p class="text-slate-500 dark:text-slate-400">暂无网址</p>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  parent: {
    type: Object,
    required: true
  },
  children: {
    type: Array,
    default: () => []
  },
  maxDisplay: {
    type: Number,
    default: 24
  }
})

const { fetchWebsites } = useWebsites()

// 当前选中的子分类ID
const selectedChildId = ref('')

// 网址列表
const websites = ref([])
const loading = ref(false)

// 生成渐变色
const gradients = [
  'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
  'linear-gradient(135deg, #3B82F6 0%, #06B6D4 100%)',
  'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)',
  'linear-gradient(135deg, #10B981 0%, #3B82F6 100%)',
  'linear-gradient(135deg, #F59E0B 0%, #EF4444 100%)',
  'linear-gradient(135deg, #06B6D4 0%, #10B981 100%)',
]

const gradientBg = computed(() => {
  const index = props.parent.id?.charCodeAt(0) % gradients.length || 0
  return gradients[index] || gradients[0]
})

// 展示的网址（限制数量）
const displayedWebsites = computed(() => {
  return websites.value.slice(0, props.maxDisplay)
})

// 加载网址
const loadWebsites = async () => {
  if (!selectedChildId.value) return

  loading.value = true
  try {
    const result = await fetchWebsites({
      category_id: selectedChildId.value,
      limit: props.maxDisplay + 1, // 多取1个判断是否还有更多
      visible: true
    })
    websites.value = result.data || []
  } catch (error) {
    console.error('加载网址失败:', error)
  } finally {
    loading.value = false
  }
}

// 监听子分类变化
watch(selectedChildId, loadWebsites, { immediate: true })

// 初始化：默认选中第一个子分类
watch(() => props.children, (newChildren) => {
  if (newChildren?.length > 0 && !selectedChildId.value) {
    selectedChildId.value = newChildren[0].id
  }
}, { immediate: true })
</script>
