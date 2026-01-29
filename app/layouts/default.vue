<template>
  <LayoutBanner />
  <LayoutHeader />
  <!-- main -->
  <main class="min-h-[calc(100vh_-_var(--height-header))]">
    <slot />
  </main>

  <!-- border -->
  <div class="flex items-end w-full">
    <div class="w-full border-t border-t-[--color-border] border-solid"></div>
    <img class="block mx-10" width="20" src="/images/logo-icon.webp" alt="" />
    <div class="w-full border-t border-t-[--color-border] border-solid"></div>
  </div>
  <LayoutFooter />
</template>
