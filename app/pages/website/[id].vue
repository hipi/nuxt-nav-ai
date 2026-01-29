<template>
  <div class="min-h-[calc(100vh-var(--height-header))] py-8">
    <div class="max-w-[var(--width-layout)] mx-auto px-4 sm:px-6 lg:px-8">
      <!-- 加载状态 -->
      <div v-if="pending" class="flex justify-center py-20">
        <Icon name="ri:loader-4-line" class="animate-spin text-indigo-500" size="48" />
      </div>

      <template v-else-if="website">
        <!-- 面包屑 -->
        <nav class="flex items-center gap-2 text-sm mb-6">
          <NuxtLink
            to="/"
            class="text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            首页
          </NuxtLink>
          <Icon name="ri:arrow-right-s-line" class="text-slate-400" size="16" />
          <NuxtLink
            v-if="category"
            :to="`/category/${category.id}`"
            class="text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            {{ category.name }}
          </NuxtLink>
          <Icon v-if="category" name="ri:arrow-right-s-line" class="text-slate-400" size="16" />
          <span class="text-slate-800 dark:text-slate-200 font-medium truncate">{{ website.title }}</span>
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- 左侧：网址信息 -->
          <div class="lg:col-span-2 space-y-6">
            <!-- 网址卡片 -->
            <div class="glass-card p-6 sm:p-8">
              <div class="flex items-start gap-5">
                <div
                  class="flex-shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl flex items-center justify-center text-white text-3xl sm:text-4xl font-bold shadow-xl"
                  :style="{ background: gradientBg }"
                >
                  <img
                    v-if="website.icon"
                    :src="website.icon"
                    class="w-12 h-12 sm:w-16 sm:h-16 object-contain"
                    :alt="website.title"
                    @error="handleImageError"
                  />
                  <span v-else>{{ firstLetter }}</span>
                </div>

                <div class="flex-1 min-w-0">
                  <h1 class="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 mb-2">
                    {{ website.title }}
                  </h1>
                  <p
                    v-if="website.description"
                    class="text-slate-600 dark:text-slate-400 mb-4 line-clamp-2"
                  >
                    {{ website.description }}
                  </p>

                  <!-- 标签 -->
                  <div v-if="website.tags?.length" class="flex flex-wrap gap-2 mb-4">
                    <span
                      v-for="tag in website.tags"
                      :key="tag"
                      class="px-3 py-1 text-sm rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300"
                    >
                      {{ tag }}
                    </span>
                  </div>

                  <!-- 操作按钮 -->
                  <div class="flex flex-wrap gap-3">
                    <a
                      :href="website.href"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="inline-flex items-center gap-2 px-6 py-3 gradient-bg text-white font-medium rounded-xl shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 transition-all"
                      @click="trackVisit"
                    >
                      <Icon name="ri:external-link-line" size="18" />
                      访问网站
                    </a>
                    <button
                      @click="copyLink"
                      class="inline-flex items-center gap-2 px-4 py-3 glass font-medium rounded-xl hover:bg-white/80 dark:hover:bg-slate-800/80 transition-colors"
                    >
                      <Icon :name="copied ? 'ri:check-line' : 'ri:link'" size="18" />
                      {{ copied ? '已复制' : '复制链接' }}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- 详情介绍 -->
            <div v-if="website.detail" class="glass-card p-6 sm:p-8">
              <h2 class="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
                <Icon name="ri:article-line" class="text-indigo-500" />
                详细介绍
              </h2>
              <div
                class="prose dark:prose-invert max-w-none prose-slate"
                v-html="renderedDetail"
              />
            </div>
          </div>

          <!-- 右侧：相关信息 -->
          <div class="space-y-6">
            <!-- 统计信息 -->
            <div class="glass-card p-5">
              <h3 class="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">
                统计信息
              </h3>
              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <span class="text-slate-600 dark:text-slate-400 flex items-center gap-2">
                    <Icon name="ri:eye-line" size="16" />
                    访问量
                  </span>
                  <span class="font-medium text-slate-800 dark:text-slate-200">{{ website.views || 0 }}</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-slate-600 dark:text-slate-400 flex items-center gap-2">
                    <Icon name="ri:calendar-line" size="16" />
                    添加时间
                  </span>
                  <span class="font-medium text-slate-800 dark:text-slate-200">{{ formatDate(website.created_at) }}</span>
                </div>
              </div>
            </div>

            <!-- 所属分类 -->
            <div v-if="category" class="glass-card p-5">
              <h3 class="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">
                所属分类
              </h3>
              <NuxtLink
                :to="`/category/${category.id}`"
                class="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <div
                  class="w-10 h-10 rounded-lg flex items-center justify-center text-white"
                  :style="{ background: gradientBg }"
                >
                  <Icon :name="category.icon || 'ri:folder-3-line'" size="20" />
                </div>
                <div>
                  <div class="font-medium text-slate-800 dark:text-slate-100">{{ category.name }}</div>
                  <div class="text-sm text-slate-500 dark:text-slate-400">查看该分类更多内容</div>
                </div>
                <Icon name="ri:arrow-right-s-line" class="ml-auto text-slate-400" size="20" />
              </NuxtLink>
            </div>

            <!-- 相关推荐 -->
            <div v-if="relatedWebsites.length" class="glass-card p-5">
              <h3 class="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">
                相关推荐
              </h3>
              <div class="space-y-3">
                <NuxtLink
                  v-for="item in relatedWebsites"
                  :key="item.id"
                  :to="`/website/${item.id}`"
                  class="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group"
                >
                  <div class="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                    {{ item.title?.charAt(0)?.toUpperCase() }}
                  </div>
                  <div class="flex-1 min-w-0">
                    <div class="font-medium text-slate-800 dark:text-slate-100 truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {{ item.title }}
                    </div>
                    <div class="text-sm text-slate-500 dark:text-slate-400 truncate">{{ item.description }}</div>
                  </div>
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </template>

      <!-- 网址不存在 -->
      <div v-else class="text-center py-20">
        <Icon name="ri:error-warning-line" size="64" class="text-slate-300 dark:text-slate-600 mx-auto mb-4" />
        <h3 class="text-lg font-medium text-slate-700 dark:text-slate-300 mb-2">网址不存在</h3>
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
import MarkdownIt from 'markdown-it'

const route = useRoute()
const websiteId = route.params.id

const { fetchWebsiteById, fetchWebsites } = useWebsites()
const { flatCategories } = useCategories()

const website = ref(null)
const category = ref(null)
const relatedWebsites = ref([])
const pending = ref(true)
const copied = ref(false)

// Markdown 渲染器
const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true
})

// 生成渐变色
const gradients = [
  'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
  'linear-gradient(135deg, #3B82F6 0%, #06B6D4 100%)',
  'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)',
  'linear-gradient(135deg, #10B981 0%, #3B82F6 100%)',
]

const gradientBg = computed(() => {
  const index = website.value?.id % gradients.length || 0
  return gradients[index] || gradients[0]
})

// 首字母
const firstLetter = computed(() => {
  return website.value?.title?.charAt(0)?.toUpperCase() || '?'
})

// 渲染 Markdown
const renderedDetail = computed(() => {
  if (!website.value?.detail) return ''
  return md.render(website.value.detail)
})

// 加载数据
const loadData = async () => {
  pending.value = true
  try {
    // 获取网址详情并记录访问
    website.value = await fetchWebsiteById(websiteId, true)

    if (website.value) {
      // 获取分类信息
      category.value = flatCategories.value?.find(c => c.id === website.value.category_id)

      // 获取相关推荐（同分类的其他网址）
      const result = await fetchWebsites({
        category_id: website.value.category_id,
        limit: 5,
        visible: true
      })
      relatedWebsites.value = (result.data || [])
        .filter(w => w.id !== website.value.id)
        .slice(0, 4)
    }
  } finally {
    pending.value = false
  }
}

// 格式化日期
const formatDate = (dateStr) => {
  if (!dateStr) return '-'
  const date = new Date(dateStr)
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

// 复制链接
const copyLink = async () => {
  try {
    await navigator.clipboard.writeText(website.value.href)
    copied.value = true
    setTimeout(() => copied.value = false, 2000)
  } catch (err) {
    console.error('复制失败:', err)
  }
}

// 追踪访问
const trackVisit = () => {
  // 访问统计已在 fetchWebsiteById 中通过 track=true 参数完成
}

// 图片加载失败处理
const handleImageError = (e) => {
  e.target.style.display = 'none'
}

// SEO
useHead(() => ({
  title: website.value ? `${website.value.title} - NavSite` : '网址详情 - NavSite',
  meta: [
    { name: 'description', content: website.value?.description || '查看网址详情' }
  ]
}))

onMounted(() => {
  loadData()
})
</script>

<style>
/* Markdown 样式 */
.prose h1, .prose h2, .prose h3 {
  color: var(--color-text);
  margin-top: 1.5em;
  margin-bottom: 0.75em;
}

.prose p {
  color: var(--color-text-secondary);
  line-height: 1.8;
  margin-bottom: 1em;
}

.prose ul {
  list-style: disc;
  padding-left: 1.5em;
  margin-bottom: 1em;
}

.prose li {
  color: var(--color-text-secondary);
  margin-bottom: 0.5em;
}

.prose strong {
  color: var(--color-text);
  font-weight: 600;
}

.prose a {
  color: var(--color-primary);
  text-decoration: none;
}

.prose a:hover {
  text-decoration: underline;
}

.prose code {
  background: var(--color-bg-elevated);
  padding: 0.2em 0.4em;
  border-radius: 4px;
  font-size: 0.9em;
  color: var(--color-primary);
}

.prose pre {
  background: var(--color-bg-elevated);
  padding: 1em;
  border-radius: 8px;
  overflow-x: auto;
  margin-bottom: 1em;
}

.prose pre code {
  background: none;
  padding: 0;
  color: inherit;
}
</style>
