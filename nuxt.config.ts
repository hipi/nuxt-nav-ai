// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-08-23",
  devtools: { enabled: true },
  app: {
    rootId: "sunav",
    head: {
      htmlAttrs: {
        lang: "zh-CN",
      },
    },
  },

  css: ["~/assets/css/global.scss"],
  devServer: {
    port: 10020,
  },
  modules: ["@unocss/nuxt", "@nuxt/scripts", "@nuxt/icon", "@nuxt/content", "@vueuse/nuxt"],
  content: {
    build: {
      markdown: {
        highlight: {
          theme: "github-dark",
        },
      },
    },
  },
  routeRules: {
    // "/api/*": { cache: { maxAge: 10 * 60 } },
  },
  runtimeConfig: {

  },
});
