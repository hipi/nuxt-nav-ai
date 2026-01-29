<template>
  <div class="min-h-screen bg-[var(--color-bg)]">
    <LayoutHeader />
    
    <!-- 主内容区 - 添加顶部间距给固定头部 -->
    <main class="pt-[var(--height-header)]">
      <slot />
    </main>

    <!-- 页脚 -->
    <LayoutFooter />
  </div>
</template>
