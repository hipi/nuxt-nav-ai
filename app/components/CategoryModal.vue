<template>
  <Teleport to="body">
    <div v-if="show" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <!-- 遮罩 -->
      <div 
        class="absolute inset-0 bg-black/50 backdrop-blur-sm"
        @click="close"
      ></div>

      <!-- 弹窗 -->
      <div class="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <!-- 头部 -->
        <div class="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h3 class="text-lg font-semibold text-slate-800">管理分类</h3>
          <button
            @click="close"
            class="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <Icon name="ri:close-line" size="20" />
          </button>
        </div>

        <!-- 内容区 -->
        <div class="flex-1 overflow-y-auto p-6">
          <!-- 添加分类表单 -->
          <div class="bg-slate-50 rounded-xl p-4 mb-6">
            <h4 class="text-sm font-medium text-slate-700 mb-3">{{ isEditCategory ? '编辑分类' : '添加分类' }}</h4>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
              <select
                v-model="categoryForm.pid"
                required
                class="px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="">选择所属导航</option>
                <option v-for="nav in navs" :key="nav.id" :value="nav.id">{{ nav.name }}</option>
              </select>
              <input
                v-model="categoryForm.name"
                type="text"
                required
                placeholder="分类名称"
                class="px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
              <input
                v-model.number="categoryForm.sort"
                type="number"
                placeholder="排序"
                class="px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div class="flex justify-end gap-2 mt-3">
              <button
                v-if="isEditCategory"
                type="button"
                @click="cancelEditCategory"
                class="px-4 py-2 text-slate-600 text-sm hover:bg-white rounded-lg transition-colors"
              >
                取消
              </button>
              <button
                type="button"
                @click="submitCategory"
                :disabled="categoryLoading"
                class="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white text-sm font-medium rounded-lg transition-colors"
              >
                {{ isEditCategory ? '保存' : '添加' }}
              </button>
            </div>
          </div>

          <!-- 分类列表 -->
          <div class="space-y-4">
            <div v-for="nav in navs" :key="nav.id" class="border border-slate-200 rounded-xl overflow-hidden">
              <!-- 导航标题 -->
              <div class="bg-slate-50 px-4 py-3 flex items-center gap-2">
                <Icon :name="nav.icon || 'ri:folder-line'" size="18" class="text-indigo-600" />
                <span class="font-medium text-slate-700">{{ nav.name }}</span>
                <span class="text-xs text-slate-400">({{ nav.category?.length || 0 }})</span>
              </div>
              
              <!-- 分类列表 -->
              <div v-if="nav.category?.length" class="divide-y divide-slate-100">
                <div
                  v-for="cat in nav.category"
                  :key="cat.id"
                  class="flex items-center justify-between px-4 py-3 hover:bg-slate-50"
                >
                  <div class="flex items-center gap-3">
                    <span class="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                    <span class="text-sm text-slate-700">{{ cat.name }}</span>
                    <span class="text-xs text-slate-400">排序: {{ cat.sort || 0 }}</span>
                  </div>
                  <div class="flex items-center gap-1">
                    <button
                      @click="editCategory(cat, nav.id)"
                      class="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                      title="编辑"
                    >
                      <Icon name="ri:edit-line" size="16" />
                    </button>
                    <button
                      @click="deleteCategory(cat.id)"
                      class="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="删除"
                    >
                      <Icon name="ri:delete-bin-line" size="16" />
                    </button>
                  </div>
                </div>
              </div>
              <div v-else class="px-4 py-6 text-center text-slate-400 text-sm">
                暂无分类
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
const props = defineProps({
  show: Boolean,
  navs: Array
})

const emit = defineEmits(['close', 'submit', 'delete'])

const categoryLoading = ref(false)
const isEditCategory = ref(false)
const editingCategoryId = ref(null)

const categoryForm = reactive({
  pid: '',
  name: '',
  sort: 0
})

const resetCategoryForm = () => {
  categoryForm.pid = ''
  categoryForm.name = ''
  categoryForm.sort = 0
  isEditCategory.value = false
  editingCategoryId.value = null
}

const submitCategory = () => {
  if (!categoryForm.pid || !categoryForm.name.trim()) return
  
  const data = {
    ...categoryForm,
    id: isEditCategory.value ? editingCategoryId.value : undefined
  }
  
  emit('submit', { isEdit: isEditCategory.value, data })
  resetCategoryForm()
}

const editCategory = (cat, navId) => {
  categoryForm.pid = navId
  categoryForm.name = cat.name
  categoryForm.sort = cat.sort || 0
  isEditCategory.value = true
  editingCategoryId.value = cat.id
}

const cancelEditCategory = () => {
  resetCategoryForm()
}

const deleteCategory = (id) => {
  if (confirm('确定要删除此分类吗？该分类下的链接也会被删除。')) {
    emit('delete', id)
  }
}

const close = () => {
  emit('close')
  resetCategoryForm()
}
</script>