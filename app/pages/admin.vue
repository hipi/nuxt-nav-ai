<template>
  <div class="min-h-[calc(100vh-var(--height-header))]">
    <div class="max-w-[var(--width-layout)] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="flex flex-col lg:flex-row gap-8">
        <!-- 侧边栏 -->
        <aside class="lg:w-64 flex-shrink-0">
          <div class="glass-card p-4 sticky top-[calc(var(--height-header)+2rem)]">
            <h2 class="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4 px-3">
              管理后台
            </h2>
            <nav class="space-y-1">
              <button
                v-for="item in menuItems"
                :key="item.id"
                @click="currentTab = item.id"
                class="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors"
                :class="currentTab === item.id 
                  ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400' 
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'"
              >
                <Icon :name="item.icon" size="18" />
                {{ item.name }}
              </button>
            </nav>
          </div>
        </aside>

        <!-- 主内容 -->
        <main class="flex-1 min-w-0">
          <!-- 网址管理 -->
          <div v-if="currentTab === 'websites'">
            <div class="flex items-center justify-between mb-6">
              <h2 class="text-2xl font-bold text-slate-800 dark:text-slate-100">网址管理</h2>
              <button
                @click="openWebsiteModal()"
                class="inline-flex items-center gap-2 px-5 py-2.5 gradient-bg text-white font-medium rounded-xl shadow-lg shadow-indigo-500/30 hover:shadow-xl transition-all"
              >
                <Icon name="ri:add-line" size="18" />
                添加网址
              </button>
            </div>

            <!-- 网址列表 -->
            <div class="glass-card overflow-hidden">
              <div class="overflow-x-auto">
                <table class="w-full">
                  <thead class="bg-slate-50/50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
                    <tr>
                      <th class="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase">网址</th>
                      <th class="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase">分类</th>
                      <th class="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase">访问量</th>
                      <th class="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase">状态</th>
                      <th class="px-4 py-3 text-right text-xs font-medium text-slate-500 dark:text-slate-400 uppercase">操作</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-200 dark:divide-slate-700">
                    <tr
                      v-for="website in websites"
                      :key="website.id"
                      class="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors"
                    >
                      <td class="px-4 py-3">
                        <div class="flex items-center gap-3">
                          <div class="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center text-white font-bold">
                            {{ website.title?.charAt(0)?.toUpperCase() }}
                          </div>
                          <div>
                            <div class="font-medium text-slate-800 dark:text-slate-100">{{ website.title }}</div>
                            <div class="text-sm text-slate-500 dark:text-slate-400 truncate max-w-[200px]">{{ website.href }}</div>
                          </div>
                        </div>
                      </td>
                      <td class="px-4 py-3">
                        <span class="px-2 py-1 text-xs rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                          {{ getCategoryName(website.category_id) }}
                        </span>
                      </td>
                      <td class="px-4 py-3 text-slate-600 dark:text-slate-400">{{ website.views || 0 }}</td>
                      <td class="px-4 py-3">
                        <span
                          class="px-2 py-1 text-xs rounded-full"
                          :class="website.visible 
                            ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' 
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'"
                        >
                          {{ website.visible ? '显示' : '隐藏' }}
                        </span>
                      </td>
                      <td class="px-4 py-3 text-right">
                        <div class="flex items-center justify-end gap-2">
                          <NuxtLink
                            :to="`/website/${website.id}`"
                            class="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition-colors"
                            title="查看"
                          >
                            <Icon name="ri:eye-line" size="16" />
                          </NuxtLink>
                          <button
                            @click="openWebsiteModal(website)"
                            class="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition-colors"
                            title="编辑"
                          >
                            <Icon name="ri:edit-line" size="16" />
                          </button>
                          <button
                            @click="deleteWebsite(website)"
                            class="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                            title="删除"
                          >
                            <Icon name="ri:delete-bin-line" size="16" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <!-- 分页 -->
              <div v-if="websitePagination.totalPages > 1" class="flex justify-center p-4 border-t border-slate-200 dark:border-slate-700">
                <div class="flex items-center gap-2">
                  <button
                    @click="websitePage--"
                    :disabled="websitePage <= 1"
                    class="p-2 rounded-lg glass disabled:opacity-50"
                  >
                    <Icon name="ri:arrow-left-line" size="18" />
                  </button>
                  <span class="px-4 text-sm text-slate-600 dark:text-slate-400">{{ websitePage }} / {{ websitePagination.totalPages }}</span>
                  <button
                    @click="websitePage++"
                    :disabled="websitePage >= websitePagination.totalPages"
                    class="p-2 rounded-lg glass disabled:opacity-50"
                  >
                    <Icon name="ri:arrow-right-line" size="18" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- 分类管理 -->
          <div v-else-if="currentTab === 'categories'">
            <div class="flex items-center justify-between mb-6">
              <h2 class="text-2xl font-bold text-slate-800 dark:text-slate-100">分类管理</h2>
              <button
                @click="openCategoryModal()"
                class="inline-flex items-center gap-2 px-5 py-2.5 gradient-bg text-white font-medium rounded-xl shadow-lg shadow-indigo-500/30 hover:shadow-xl transition-all"
              >
                <Icon name="ri:add-line" size="18" />
                添加分类
              </button>
            </div>

            <!-- 分类树 -->
            <div class="space-y-4">
              <div
                v-for="parent in categories"
                :key="parent.id"
                class="glass-card overflow-hidden"
              >
                <!-- 一级分类 -->
                <div class="flex items-center justify-between p-4 bg-slate-50/50 dark:bg-slate-800/30 border-b border-slate-200 dark:border-slate-700">
                  <div class="flex items-center gap-3">
                    <Icon :name="parent.icon || 'ri:folder-3-line'" size="20" class="text-indigo-500" />
                    <span class="font-medium text-slate-800 dark:text-slate-100">{{ parent.name }}</span>
                    <span v-if="parent.description" class="text-sm text-slate-500 dark:text-slate-400">- {{ parent.description }}</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <button
                      @click="openCategoryModal(null, parent.id)"
                      class="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition-colors"
                      title="添加子分类"
                    >
                      <Icon name="ri:add-line" size="16" />
                    </button>
                    <button
                      @click="openCategoryModal(parent)"
                      class="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition-colors"
                      title="编辑"
                    >
                      <Icon name="ri:edit-line" size="16" />
                    </button>
                    <button
                      @click="deleteCategory(parent)"
                      class="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                      title="删除"
                    >
                      <Icon name="ri:delete-bin-line" size="16" />
                    </button>
                  </div>
                </div>
                <!-- 子分类 -->
                <div v-if="parent.children?.length" class="divide-y divide-slate-200 dark:divide-slate-700">
                  <div
                    v-for="child in parent.children"
                    :key="child.id"
                    class="flex items-center justify-between px-4 py-3 pl-12 hover:bg-slate-50/30 dark:hover:bg-slate-800/30 transition-colors"
                  >
                    <div class="flex items-center gap-3">
                      <Icon name="ri:corner-down-right-line" size="16" class="text-slate-400" />
                      <span class="text-slate-700 dark:text-slate-300">{{ child.name }}</span>
                    </div>
                    <div class="flex items-center gap-2">
                      <button
                        @click="openCategoryModal(child, parent.id)"
                        class="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition-colors"
                        title="编辑"
                      >
                        <Icon name="ri:edit-line" size="16" />
                      </button>
                      <button
                        @click="deleteCategory(child)"
                        class="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                        title="删除"
                      >
                        <Icon name="ri:delete-bin-line" size="16" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>

    <!-- 网址编辑弹窗 -->
    <AdminWebsiteModal
      v-model:show="showWebsiteModal"
      :website="editingWebsite"
      :categories="flatCategories"
      @save="saveWebsite"
    />

    <!-- 分类编辑弹窗 -->
    <AdminCategoryModal
      v-model:show="showCategoryModal"
      :category="editingCategory"
      :parent-id="selectedParentId"
      :parent-categories="parentCategoriesList"
      @save="saveCategory"
    />
  </div>
</template>

<script setup>
// 页面布局
definePageMeta({
  layout: 'default'
})

// 菜单
const menuItems = [
  { id: 'websites', name: '网址管理', icon: 'ri:links-line' },
  { id: 'categories', name: '分类管理', icon: 'ri:folder-3-line' }
]

const currentTab = ref('websites')

// 数据
const { categories, flatCategories, parentCategories, refreshCategories } = useCategories()
const { fetchWebsites, createWebsite, updateWebsite, deleteWebsite: delWebsite } = useWebsites()
const { createCategory, updateCategory, deleteCategory: delCategory } = useCategories()

const websites = ref([])
const websitePage = ref(1)
const websitePagination = ref({ page: 1, totalPages: 1 })

// 弹窗状态
const showWebsiteModal = ref(false)
const showCategoryModal = ref(false)
const editingWebsite = ref(null)
const editingCategory = ref(null)
const selectedParentId = ref(null)

// 加载网址列表
const loadWebsites = async () => {
  const result = await fetchWebsites({
    page: websitePage.value,
    limit: 20
    // 不传 visible 参数，获取所有数据
  })
  websites.value = result.data || []
  websitePagination.value = result.pagination
}

// 获取分类名称
const getCategoryName = (categoryId) => {
  const cat = flatCategories.value?.find(c => c.id === categoryId)
  return cat?.name || '-'
}

// 网址管理
const openWebsiteModal = (website = null) => {
  editingWebsite.value = website
  showWebsiteModal.value = true
}

const saveWebsite = async (data) => {
  try {
    if (data.id) {
      await updateWebsite(data.id, data)
    } else {
      await createWebsite(data)
    }
    await loadWebsites()
    showWebsiteModal.value = false
  } catch (error) {
    console.error('保存网址失败:', error)
    alert('保存失败: ' + (error.message || '未知错误'))
  }
}

const deleteWebsite = async (website) => {
  if (!confirm(`确定要删除 "${website.title}" 吗？`)) return
  await delWebsite(website.id)
  await loadWebsites()
}

// 分类管理
const openCategoryModal = (category = null, parentId = null) => {
  editingCategory.value = category
  selectedParentId.value = parentId
  showCategoryModal.value = true
}

const parentCategoriesList = computed(() => flatCategories.value?.filter(c => !c.parent_id) || [])

const saveCategory = async (data) => {
  try {
    if (data.id) {
      await updateCategory(data.id, data)
    } else {
      await createCategory(data)
    }
    await refreshCategories()
    showCategoryModal.value = false
  } catch (error) {
    console.error('保存分类失败:', error)
    alert('保存失败: ' + (error.message || '未知错误'))
  }
}

const deleteCategory = async (category) => {
  if (!confirm(`确定要删除分类 "${category.name}" 吗？其子分类和网址也会被删除。`)) return
  await delCategory(category.id)
  await refreshCategories()
}

// 监听页码
watch(websitePage, () => loadWebsites())

// 初始化
onMounted(() => {
  loadWebsites()
})

// SEO
useHead({
  title: '管理后台 - NavSite'
})
</script>
