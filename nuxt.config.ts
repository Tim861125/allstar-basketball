import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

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

  // 靜態化：從首頁開始爬所有 <NuxtLink>（含每個 /events/[id]），
  // 建置時呼叫 server API 讀 SQLite，把資料烤進靜態頁面。
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/'],
      failOnError: false,
    },
  },

  // 報名表單會 POST 到這個 Apps Script Web App 網址（寫進 Google Sheet）。
  // 由環境變數 NUXT_PUBLIC_REGISTRATION_ENDPOINT 注入，詳見 DEPLOY.md。
  runtimeConfig: {
    public: {
      registrationEndpoint: '',
    },
  },

  // GitHub Pages 是純靜態主機：
  // - Project Pages（username.github.io/allstar-basketball）→ baseURL 要設成 /allstar-basketball/
  // - User/Org Pages 或自訂域名 → baseURL 保持 /
  // CI 會用環境變數 NUXT_APP_BASE_URL 帶入，本機 generate 預設為 /
  app: {
    baseURL: process.env.NUXT_APP_BASE_URL ?? '/',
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
