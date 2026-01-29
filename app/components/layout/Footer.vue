<template>
  <footer class="py-8 mt-auto border-t border-slate-200 dark:border-slate-800">
    <div class="max-w-[var(--width-layout)] mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-2 text-slate-500 dark:text-slate-400">
          <Icon name="ri:compass-3-line" size="20" />
          <span class="text-sm">NavSite - 发现优质网址</span>
        </div>
        <div class="text-sm text-slate-400 dark:text-slate-500">
          © {{ new Date().getFullYear() }} NavSite. All rights reserved.
        </div>
      </div>
    </div>
  </footer>
</template>
