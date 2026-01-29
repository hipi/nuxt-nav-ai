<template>
  <Teleport to="body">
    <div v-if="show" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <!-- 遮罩 -->
      <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" @click="close" />

      <!-- 弹窗 -->
      <div class="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-card">
        <!-- 头部 -->
        <div class="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-700">
          <h3 class="text-lg font-semibold text-slate-800 dark:text-slate-100">
            {{ isEdit ? '编辑网址' : '添加网址' }}
          </h3>
          <button
            @click="close"
            class="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
          >
            <Icon name="ri:close-line" size="20" />
          </button>
        </div>

        <!-- 表单 -->
        <form @submit.prevent="submit" class="p-6 space-y-5">
          <!-- 标题 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              标题 <span class="text-red-500">*</span>
            </label>
            <input
              v-model="form.title"
              type="text"
              required
              placeholder="输入网站名称"
              class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:text-slate-100"
            />
          </div>

          <!-- 链接 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              链接地址 <span class="text-red-500">*</span>
            </label>
            <input
              v-model="form.href"
              type="url"
              required
              placeholder="https://example.com"
              class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:text-slate-100"
            />
          </div>

          <!-- 分类 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              所属分类 <span class="text-red-500">*</span>
            </label>
            <select
              v-model="form.category_id"
              required
              class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:text-slate-100"
            >
              <option value="">请选择分类</option>
              <optgroup v-for="parent in parentCategories" :key="parent.id" :label="parent.name">
                <option :value="parent.id">{{ parent.name }}</option>
                <option v-for="child in getChildren(parent.id)" :key="child.id" :value="child.id">
                  &nbsp;&nbsp;└ {{ child.name }}
                </option>
              </optgroup>
            </select>
          </div>

          <!-- 图标 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              图标 URL
            </label>
            <div class="flex gap-3">
              <input
                v-model="form.icon"
                type="url"
                placeholder="https://example.com/favicon.ico"
                class="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:text-slate-100"
              />
              <div
                v-if="form.icon"
                class="w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center overflow-hidden"
              >
                <img :src="form.icon" class="w-6 h-6 object-contain" @error="$event.target.style.display='none'">
              </div>
            </div>
          </div>

          <!-- 描述 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              简短描述
            </label>
            <input
              v-model="form.description"
              type="text"
              placeholder="一句话描述这个网站"
              class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:text-slate-100"
            />
          </div>

          <!-- 详情 (Markdown) -->
          <div>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              详细介绍 (支持 Markdown)
            </label>
            <textarea
              v-model="form.detail"
              rows="6"
              placeholder="输入详细介绍，支持 Markdown 格式..."
              class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:text-slate-100 resize-none font-mono"
            />
          </div>

          <!-- 标签 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              标签
            </label>
            <div class="flex items-center gap-2">
              <input
                v-model="tagInput"
                type="text"
                placeholder="输入标签按回车添加"
                class="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:text-slate-100"
                @keydown.enter.prevent="addTag"
              />
              <button
                type="button"
                @click="addTag"
                class="px-4 py-2.5 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 text-sm font-medium rounded-lg transition-colors"
              >
                添加
              </button>
            </div>
            <div v-if="form.tags?.length" class="flex flex-wrap gap-2 mt-2">
              <span
                v-for="(tag, index) in form.tags"
                :key="index"
                class="inline-flex items-center gap-1 px-3 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-sm rounded-full"
              >
                {{ tag }}
                <button
                  type="button"
                  @click="removeTag(index)"
                  class="hover:text-indigo-900 dark:hover:text-indigo-100"
                >
                  <Icon name="ri:close-line" size="14" />
                </button>
              </span>
            </div>
          </div>

          <!-- 排序和状态 -->
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                排序
              </label>
              <input
                v-model.number="form.sort"
                type="number"
                placeholder="0"
                class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:text-slate-100"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                状态
              </label>
              <select
                v-model="form.visible"
                class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:text-slate-100"
              >
                <option :value="true">显示</option>
                <option :value="false">隐藏</option>
              </select>
            </div>
          </div>

          <!-- 操作按钮 -->
          <div class="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
            <button
              type="button"
              @click="close"
              class="px-5 py-2.5 text-slate-600 dark:text-slate-400 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              class="px-5 py-2.5 gradient-bg text-white text-sm font-medium rounded-lg shadow-lg shadow-indigo-500/30 hover:shadow-xl transition-all"
            >
              {{ isEdit ? '保存修改' : '确认添加' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
const props = defineProps({
  show: Boolean,
  website: Object,
  categories: Array
})

const emit = defineEmits(['update:show', 'save'])

const tagInput = ref('')

const form = reactive({
  id: null,
  title: '',
  href: '',
  category_id: '',
  icon: '',
  description: '',
  detail: '',
  tags: [],
  sort: 0,
  visible: true
})

const isEdit = computed(() => !!props.website)

// 一级分类
const parentCategories = computed(() => {
  return props.categories?.filter(c => !c.parent_id) || []
})

// 获取子分类
const getChildren = (parentId) => {
  return props.categories?.filter(c => c.parent_id === parentId) || []
}
const resetForm = () => {
  form.id = null
  form.title = ''
  form.href = ''
  form.category_id = ''
  form.icon = ''
  form.description = ''
  form.detail = ''
  form.tags = []
  form.sort = 0
  form.visible = true
  tagInput.value = ''
}
// 监听编辑数据
watch(() => props.website, (newVal) => {
  if (newVal) {
    form.id = newVal.id
    form.title = newVal.title || ''
    form.href = newVal.href || ''
    form.category_id = newVal.category_id || ''
    form.icon = newVal.icon || ''
    form.description = newVal.description || ''
    form.detail = newVal.detail || ''
    form.tags = newVal.tags || []
    form.sort = newVal.sort || 0
    form.visible = newVal.visible !== false
  } else {
    resetForm()
  }
}, { immediate: true })



const addTag = () => {
  const tag = tagInput.value.trim()
  if (tag && !form.tags.includes(tag)) {
    form.tags.push(tag)
    tagInput.value = ''
  }
}

const removeTag = (index) => {
  form.tags.splice(index, 1)
}

const submit = () => {
  // 验证必填字段
  if (!form.title.trim()) {
    alert('请输入标题')
    return
  }
  if (!form.href.trim()) {
    alert('请输入链接地址')
    return
  }
  if (!form.category_id) {
    alert('请选择分类')
    return
  }
  
  // 构建提交数据
  const data = {
    id: form.id,
    title: form.title.trim(),
    href: form.href.trim(),
    category_id: form.category_id,
    icon: form.icon?.trim() || '',
    description: form.description?.trim() || '',
    detail: form.detail?.trim() || '',
    tags: form.tags || [],
    sort: Number(form.sort) || 0,
    visible: Boolean(form.visible)
  }
  
  console.log('提交网址数据:', data)
  emit('save', data)
}

const close = () => {
  emit('update:show', false)
  resetForm()
}
</script>
