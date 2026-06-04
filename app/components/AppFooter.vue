<script setup lang="ts">
import { AtSign, Mail, MapPin, Phone } from '@lucide/vue'

const links = [
  { to: '/events', label: '活動場次' },
  { to: '/about', label: '關於我們' },
  { to: '/venues', label: '場地資訊' },
  { to: '/gallery', label: '相片花絮' },
  { to: '/faq', label: '常見問答' },
]
</script>

<template>
  <footer class="mt-20 border-t bg-muted/40">
    <div
      class="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 md:grid-cols-4"
    >
      <div class="sm:col-span-2 md:col-span-1">
        <div class="flex items-center gap-2 font-bold">
          <span
            class="flex size-9 items-center justify-center rounded-full bg-primary text-lg text-primary-foreground"
          >
            🏀
          </span>
          全明星週末籃球團
        </div>
        <p class="mt-3 text-sm text-muted-foreground">
          一群熱愛籃球的朋友，每週固定在台北揪球。不分程度、不分年齡，球場見！
        </p>
      </div>

      <div>
        <h3 class="mb-3 text-sm font-semibold">快速連結</h3>
        <ul class="space-y-2 text-sm text-muted-foreground">
          <li v-for="link in links" :key="link.to">
            <NuxtLink :to="link.to" class="hover:text-primary">
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </div>

      <div>
        <h3 class="mb-3 text-sm font-semibold">聯絡我們</h3>
        <ul class="space-y-2 text-sm text-muted-foreground">
          <li class="flex items-center gap-2">
            <Phone class="size-4" /> 0900-123-456
          </li>
          <li class="flex items-center gap-2">
            <Mail class="size-4" /> hi@allstarhoops.tw
          </li>
          <li class="flex items-center gap-2">
            <AtSign class="size-4" /> @allstar.hoops
          </li>
        </ul>
      </div>

      <div>
        <h3 class="mb-3 text-sm font-semibold">主要球場</h3>
        <ul class="space-y-2 text-sm text-muted-foreground">
          <li class="flex items-start gap-2">
            <MapPin class="mt-0.5 size-4 shrink-0" /> 台北市・中山／萬華／信義
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t py-4">
      <p class="text-center text-xs text-muted-foreground">
        © 2026 全明星週末籃球團 AllStar Hoops．本站為示範作品，內容皆為虛構。
      </p>
    </div>
  </footer>
</template>
