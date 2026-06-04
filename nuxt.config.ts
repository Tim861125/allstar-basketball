import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // Cloudflare Pages 全端部署（Nitro 會輸出 _worker.js 到 dist/）
  nitro: {
    preset: 'cloudflare-pages',
  },

  // 伺服器端機密：本地由 .env 提供、Cloudflare 由環境變數提供
  // NUXT_TURSO_URL -> runtimeConfig.tursoUrl，NUXT_TURSO_TOKEN -> runtimeConfig.tursoToken
  runtimeConfig: {
    tursoUrl: '',
    tursoToken: '',
  },

  modules: [
    '@pinia/nuxt',
    '@vueuse/nuxt',
    '@nuxt/icon',
    'shadcn-nuxt',
    '@nuxt/eslint',
  ],

  css: ['~/assets/css/tailwind.css', 'vue-sonner/style.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  shadcn: {
    prefix: '',
    componentDir: './app/components/ui',
  },

  app: {
    head: {
      title: '全明星週末籃球團 | AllStar Hoops',
      htmlAttrs: { lang: 'zh-Hant' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            '全明星週末籃球團 — 每週固定揪人打球的籃球社團。線上查看場次、報名打球、認識球友。',
        },
      ],
    },
  },
})
