<template>
  <div class="banner w-full bg-[#000]">
    <div class="banner-content w-full flex items-center text-white h-34 p-x-14">
      <div class="flex-1 text-center">
        <!-- ✨本站唯一地址 <a href="https://www.plnav.com">plnav.com</a>✨ -->
        提示信息
      </div>
      <div class="close cursor-pointer flex" @click="handleCloseBanner">
        <Icon name="ri:close-fill" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
function handleCloseBanner() {
  console.log(1111);
}
</script>

<style lang="scss" scoped></style>
