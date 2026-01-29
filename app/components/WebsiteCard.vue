<template>
  <NuxtLink
    :to="`/website/${website.id}`"
    class="group block glass-card p-4 hover:-translate-y-1 transition-all duration-300"
  >
    <div class="flex items-start gap-4">
      <!-- 图标 -->
      <div
        class="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-xl text-white text-xl font-bold shadow-lg"
        :style="{ background: gradientBg }"
      >
        <img
          v-if="website.icon"
          :src="website.icon"
          class="w-8 h-8 object-contain"
          :alt="website.title"
          @error="handleImageError"
        />
        <span v-else>{{ firstLetter }}</span>
      </div>

      <!-- 内容 -->
      <div class="flex-1 min-w-0">
        <h3 class="font-semibold text-slate-800 dark:text-slate-100 truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
          {{ website.title }}
        </h3>
        <p
          v-if="website.description"
          class="mt-1 text-sm text-slate-500 dark:text-slate-400 line-clamp-2"
        >
          {{ website.description }}
        </p>
        
        <!-- 标签 -->
        <div v-if="website.tags?.length" class="flex flex-wrap gap-1.5 mt-2">
          <span
            v-for="tag in website.tags.slice(0, 3)"
            :key="tag"
            class="px-2 py-0.5 text-xs rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300"
          >
            {{ tag }}
          </span>
        </div>
      </div>

      <!-- 访问量 -->
      <div
        v-if="showViews"
        class="flex items-center gap-1 text-xs text-slate-400 dark:text-slate-500"
      >
        <Icon name="ri:eye-line" size="14" />
        <span>{{ formatViews(website.views) }}</span>
      </div>
    </div>
  </NuxtLink>
</template>

<script setup>
const props = defineProps({
  website: {
    type: Object,
    required: true
  },
  showViews: {
    type: Boolean,
    default: true
  }
})

// 生成渐变色
const gradients = [
  'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
  'linear-gradient(135deg, #3B82F6 0%, #06B6D4 100%)',
  'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)',
  'linear-gradient(135deg, #10B981 0%, #3B82F6 100%)',
  'linear-gradient(135deg, #F59E0B 0%, #EF4444 100%)',
  'linear-gradient(135deg, #6366F1 0%, #EC4899 100%)',
]

const gradientBg = computed(() => {
  const index = props.website.id % gradients.length
  return gradients[index] || gradients[0]
})

// 首字母
const firstLetter = computed(() => {
  return props.website.title?.charAt(0)?.toUpperCase() || '?'
})

// 格式化访问量
const formatViews = (views) => {
  if (!views) return '0'
  if (views < 1000) return views.toString()
  if (views < 10000) return (views / 1000).toFixed(1) + 'k'
  return (views / 10000).toFixed(1) + 'w'
}

// 图片加载失败处理
const handleImageError = (e) => {
  e.target.style.display = 'none'
}
</script>
