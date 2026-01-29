<template>
  <Teleport to="body">
    <div v-if="show" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <!-- 遮罩 -->
      <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" @click="close" />

      <!-- 弹窗 -->
      <div class="relative w-full max-w-lg glass-card">
        <!-- 头部 -->
        <div class="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-700">
          <h3 class="text-lg font-semibold text-slate-800 dark:text-slate-100">
            {{ isEdit ? '编辑分类' : '添加分类' }}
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
          <!-- 父分类 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              父分类
            </label>
            <select
              v-model="form.parent_id"
              class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:text-slate-100"
            >
              <option :value="null">作为一级分类</option>
              <option v-for="cat in parentCategories" :key="cat.id" :value="cat.id">
                {{ cat.name }}
              </option>
            </select>
          </div>

          <!-- ID -->
          <div>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              标识ID <span class="text-slate-400 font-normal">(用于URL，可选)</span>
            </label>
            <input
              v-model="form.id"
              type="text"
              :disabled="isEdit"
              placeholder="如：tools、design"
              class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:text-slate-100 disabled:bg-slate-100 dark:disabled:bg-slate-900 disabled:text-slate-400"
            />
          </div>

          <!-- 名称 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              名称 <span class="text-red-500">*</span>
            </label>
            <input
              v-model="form.name"
              type="text"
              required
              placeholder="输入分类名称"
              class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:text-slate-100"
            />
          </div>

          <!-- 图标 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              图标
            </label>
            <div class="flex items-center gap-3">
              <input
                v-model="form.icon"
                type="text"
                placeholder="ri:folder-3-line"
                class="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:text-slate-100"
              />
              <Icon v-if="form.icon" :name="form.icon" size="24" class="text-indigo-500" />
            </div>
            <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
              使用 Remix Icon 名称，如：ri:folder-3-line、ri:tools-line
            </p>
          </div>

          <!-- 描述 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              描述
            </label>
            <textarea
              v-model="form.description"
              rows="3"
              placeholder="输入分类描述"
              class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:text-slate-100 resize-none"
            />
          </div>

          <!-- 排序 -->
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
  category: Object,
  parentId: String,
  parentCategories: Array
})

const emit = defineEmits(['update:show', 'save'])

const form = reactive({
  id: '',
  parent_id: null,
  name: '',
  icon: '',
  description: '',
  sort: 0
})
const resetForm = () => {
  form.id = ''
  form.parent_id = props.parentId || null
  form.name = ''
  form.icon = ''
  form.description = ''
  form.sort = 0
}
const isEdit = computed(() => !!props.category)

// 监听编辑数据
watch(() => props.category, (newVal) => {
  if (newVal) {
    form.id = newVal.id || ''
    form.parent_id = newVal.parent_id || null
    form.name = newVal.name || ''
    form.icon = newVal.icon || ''
    form.description = newVal.description || ''
    form.sort = newVal.sort || 0
  } else {
    resetForm()
  }
}, { immediate: true })

// 监听父分类ID
watch(() => props.parentId, (newVal) => {
  if (newVal && !props.category) {
    form.parent_id = newVal
  }
})



const submit = () => {
  // 创建普通对象，避免 reactive 的问题
  const data = {
    id: form.id,
    parent_id: form.parent_id,
    name: form.name,
    icon: form.icon,
    description: form.description,
    sort: form.sort
  }
  
  // 如果是编辑模式，保留编辑的ID
  if (isEdit.value) {
    data.id = props.category.id
  } else {
    // 新建模式：如果没有手动输入ID，则让后端自动生成
    if (!data.id || String(data.id).trim() === '') {
      delete data.id
    }
  }
  
  console.log('提交分类数据:', data)
  emit('save', data)
}

const close = () => {
  emit('update:show', false)
  resetForm()
}
</script>
