<template>
  <aside class="w-full lg:w-60 lg:fixed lg:left-[max(0px,calc(50%-45rem))] lg:top-[var(--height-header)] lg:h-[calc(100vh-var(--height-header))] lg:overflow-y-auto bg-white border-r border-slate-200">
    <!-- 移动端横向滚动，桌面端垂直列表 -->
    <nav class="flex lg:flex-col gap-1 p-3 overflow-x-auto lg:overflow-visible">
      <!-- 全部 -->
      <button
        @click="$emit('select-nav', null)"
        :class="[
          'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors',
          !activeNav 
            ? 'bg-indigo-50 text-indigo-700' 
            : 'text-slate-600 hover:bg-slate-100'
        ]"
      >
        <Icon name="ri:apps-line" size="18" />
        <span>全部导航</span>
      </button>

      <!-- 导航列表 -->
      <div
        v-for="nav in navs"
        :key="nav.id"
        class="relative"
      >
        <button
          @click="$emit('select-nav', nav)"
          :class="[
            'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
            activeNav?.id === nav.id
              ? 'bg-indigo-50 text-indigo-700'
              : 'text-slate-600 hover:bg-slate-100'
          ]"
        >
          <Icon v-if="nav.icon" :name="nav.icon" size="18" />
          <Icon v-else name="ri:folder-line" size="18" />
          <span class="truncate">{{ nav.name }}</span>
          <Icon 
            v-if="nav.category?.length"
            name="ri:arrow-down-s-line" 
            size="16" 
            class="ml-auto transition-transform lg:block hidden"
            :class="activeNav?.id === nav.id ? 'rotate-180' : ''"
          />
        </button>

        <!-- 二级分类 - 桌面端展示 -->
        <div
          v-if="activeNav?.id === nav.id && nav.category?.length"
          class="hidden lg:block mt-1 ml-4 space-y-0.5"
        >
          <button
            v-for="cat in nav.category"
            :key="cat.id"
            @click="$emit('scroll-to-category', cat.id)"
            class="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slate-500 hover:text-indigo-600 hover:bg-indigo-50/50 transition-colors text-left"
          >
            <span class="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
            <span class="truncate">{{ cat.name }}</span>
            <span class="ml-auto text-xs text-slate-400">{{ cat.links?.length || 0 }}</span>
          </button>
        </div>
      </div>
    </nav>

    <!-- 管理按钮 -->
    <div class="hidden lg:block p-3 border-t border-slate-200 mt-auto">
      <button
        @click="$emit('open-category-modal')"
        class="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium rounded-lg transition-colors"
      >
        <Icon name="ri:settings-3-line" size="16" />
        管理分类
      </button>
    </div>
  </aside>
</template>

<script setup>
defineProps({
  navs: {
    type: Array,
    default: () => []
  },
  activeNav: {
    type: Object,
    default: null
  }
})

defineEmits(['select-nav', 'scroll-to-category', 'open-category-modal'])
</script>