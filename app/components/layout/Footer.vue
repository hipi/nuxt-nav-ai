<template>
  <footer class="text-[--color-text-muted]">
    <div class="footer-main border-b border-b-[--color-border] border-solid">
      <div
        v-if="$route.name === 'index'"
        class="w-full max-w-[--width-layout] mx-auto px-20 py-10"
      >
        asdasd
      </div>
      <div
        class="footer-main-content w-full max-w-[--width-layout] mx-auto p-20 lg:flex lg:gap-x-20"
      >
        <div class="lg:flex-1">
          <div class="flex items-center h-40">
            <img class="h-40" src="/images/logo-light.webp" alt="迷鹿导航" />
            按住 Ctrl + D 键，收藏本站！
          </div>
          <div class="info mt-10">
            迷鹿导航，致力于为用户提供方便快捷实用的网址导航服务，帮助用户快速访问常用网站，满足用户的上网需求！收录的网站涵盖了生活服务、实用工具、资源发现、AI领域、影音娱乐、设计灵感、站长工具、开发资源、探索发现等多个领域，让您的上网体验更加丰富多彩！
          </div>
        </div>
        <div class="mt-10 lg:flex-1 lg:mt-0">
          <div class="flex items-center h-40">caidan</div>
          <div class="mt-10">
            <img src="~/assets/images/secure.svg" alt="" class="inline" />
            本站为网址导航类网站，网站链接来源于投稿和网络，本站对其实际跳转内容不负任何责任。尽管收录时内容正常，但随着时间推移，不保证内容的真实性和完整性。若本站内容无意中侵犯到您的利益，请联系本站，本站会在收到信息后尽快给予处理。
          </div>
        </div>
      </div>
    </div>
    <div
      class="footer-bottom w-full max-w-[--width-layout] mx-auto px-20 py-10 text-12 lg:flex lg:items-center lg:justify-between lg:gap-x-10"
    >
      <div
        class="flex lg:flex-1 lg:justify-end items-center justify-center lg:order-2"
      >
        asdasdas
      </div>
      <div class="text-center mt-10 lg:ml-auto lg:mt-0 lg:order-1">
        Copyright ©
        {{ new Date().getFullYear() }} 迷鹿导航
        <a target="_blank" href="https://beian.miit.gov.cn/">
          苏ICP备16044037号
        </a>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref } from "vue";
</script>

<style lang="scss" scoped></style>
