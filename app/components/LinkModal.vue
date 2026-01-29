<template>
  <Teleport to="body">
    <div v-if="show" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <!-- 遮罩 -->
      <div 
        class="absolute inset-0 bg-black/50 backdrop-blur-sm"
        @click="close"
      ></div>

      <!-- 弹窗 -->
      <div class="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden">
        <!-- 头部 -->
        <div class="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h3 class="text-lg font-semibold text-slate-800">
            {{ isEdit ? '编辑链接' : '添加链接' }}
          </h3>
          <button
            @click="close"
            class="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <Icon name="ri:close-line" size="20" />
          </button>
        </div>

        <!-- 表单 -->
        <form @submit.prevent="submit" class="p-6 space-y-4">
          <!-- 导航选择 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1.5">所属导航</label>
            <select
              v-model="form.pid"
              required
              class="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              <option value="">请选择导航</option>
              <option v-for="nav in navs" :key="nav.id" :value="nav.id">{{ nav.name }}</option>
            </select>
          </div>

          <!-- 分类选择 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1.5">所属分类</label>
            <select
              v-model="form.cid"
              required
              :disabled="!form.pid"
              class="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:bg-slate-100 disabled:text-slate-400"
            >
              <option value="">请选择分类</option>
              <option v-for="cat in availableCategories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
            </select>
          </div>

          <!-- 标题 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1.5">标题</label>
            <input
              v-model="form.title"
              type="text"
              required
              placeholder="输入网站名称"
              class="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>

          <!-- 链接 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1.5">链接地址</label>
            <input
              v-model="form.href"
              type="url"
              required
              placeholder="https://example.com"
              class="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>

          <!-- 描述 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1.5">描述</label>
            <textarea
              v-model="form.desc"
              rows="2"
              placeholder="输入网站描述（选填）"
              class="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
            ></textarea>
          </div>

          <!-- 标签 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1.5">标签</label>
            <div class="flex items-center gap-2">
              <input
                v-model="tagInput"
                type="text"
                placeholder="输入标签按回车添加"
                class="flex-1 px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                @keydown.enter.prevent="addTag"
              />
              <button
                type="button"
                @click="addTag"
                class="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium rounded-lg transition-colors"
              >
                添加
              </button>
            </div>
            <!-- 标签列表 -->
            <div v-if="form.tags?.length" class="flex flex-wrap gap-2 mt-2">
              <span
                v-for="(tag, index) in form.tags"
                :key="index"
                class="inline-flex items-center gap-1 px-2.5 py-1 bg-indigo-50 text-indigo-700 text-xs rounded-full"
              >
                {{ tag }}
                <button
                  type="button"
                  @click="removeTag(index)"
                  class="hover:text-indigo-900"
                >
                  <Icon name="ri:close-line" size="12" />
                </button>
              </span>
            </div>
          </div>

          <!-- 排序 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1.5">排序</label>
            <input
              v-model.number="form.sort"
              type="number"
              placeholder="0"
              class="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>

          <!-- 操作按钮 -->
          <div class="flex items-center justify-end gap-3 pt-4">
            <button
              type="button"
              @click="close"
              class="px-5 py-2.5 text-slate-600 text-sm font-medium hover:bg-slate-100 rounded-lg transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              :disabled="loading"
              class="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
            >
              <Icon v-if="loading" name="ri:loader-4-line" class="animate-spin" size="16" />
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
  isEdit: Boolean,
  link: Object,
  navs: Array
})

const emit = defineEmits(['close', 'submit'])

const loading = ref(false)
const tagInput = ref('')

const form = reactive({
  pid: '',
  cid: '',
  title: '',
  href: '',
  desc: '',
  tags: [],
  sort: 0
})

// 重置表单函数（提升到顶部避免 TDZ 错误）
const resetForm = () => {
  form.pid = ''
  form.cid = ''
  form.title = ''
  form.href = ''
  form.desc = ''
  form.tags = []
  form.sort = 0
  tagInput.value = ''
}

// 根据选中的导航获取可用分类
const availableCategories = computed(() => {
  if (!form.pid) return []
  const nav = props.navs?.find(n => n.id === form.pid)
  return nav?.category || []
})

// 监听编辑数据变化
watch(() => props.link, (newLink) => {
  if (newLink && props.isEdit) {
    form.pid = newLink.pid || ''
    form.cid = newLink.cid || ''
    form.title = newLink.title || ''
    form.href = newLink.href || ''
    form.desc = newLink.desc || ''
    form.tags = newLink.tags || []
    form.sort = newLink.sort || 0
  } else {
    resetForm()
  }
}, { immediate: true })

// 监听导航变化，清空分类
watch(() => form.pid, (newPid, oldPid) => {
  if (oldPid && newPid !== oldPid) {
    form.cid = ''
  }
})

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

const submit = async () => {
  loading.value = true
  try {
    emit('submit', { ...form })
  } finally {
    loading.value = false
  }
}

const close = () => {
  emit('close')
  resetForm()
}
</script>