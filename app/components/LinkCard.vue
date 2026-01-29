<template>
  <a
    :href="link.href"
    target="_blank"
    rel="noopener noreferrer"
    class="group relative flex flex-col p-4 bg-white rounded-xl border border-slate-200 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-indigo-300"
  >
    <!-- 操作按钮 -->
    <div class="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
      <button
        @click.prevent="$emit('edit', link)"
        class="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
        title="编辑"
      >
        <Icon name="ri:edit-line" size="16" />
      </button>
      <button
        @click.prevent="$emit('delete', link)"
        class="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        title="删除"
      >
        <Icon name="ri:delete-bin-line" size="16" />
      </button>
    </div>

    <!-- 图标和标题 -->
    <div class="flex items-center gap-3 mb-3">
      <div class="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg text-white font-semibold text-lg">
        {{ link.title?.charAt(0)?.toUpperCase() || '?' }}
      </div>
      <h3 class="font-semibold text-slate-800 text-sm line-clamp-1 pr-12">{{ link.title }}</h3>
    </div>

    <!-- 描述 -->
    <p v-if="link.desc" class="text-slate-500 text-xs line-clamp-2 mb-3 flex-1">
      {{ link.desc }}
    </p>

    <!-- 标签 -->
    <div v-if="link.tags?.length" class="flex flex-wrap gap-1.5">
      <span
        v-for="tag in link.tags.slice(0, 3)"
        :key="tag"
        class="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs rounded-full"
      >
        {{ tag }}
      </span>
    </div>
  </a>
</template>

<script setup>
defineProps({
  link: {
    type: Object,
    required: true
  }
})

defineEmits(['edit', 'delete'])
</script>