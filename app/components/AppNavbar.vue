<script setup lang="ts">
import { Menu } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { useUiStore } from '@/stores/ui'

const ui = useUiStore()
const route = useRoute()

const links = [
  { to: '/', label: '首頁' },
  { to: '/events', label: '活動場次' },
  { to: '/about', label: '關於我們' },
  { to: '/venues', label: '場地資訊' },
  { to: '/gallery', label: '相片花絮' },
  { to: '/faq', label: '常見問答' },
]

const isActive = (to: string) =>
  to === '/' ? route.path === '/' : route.path.startsWith(to)
</script>

<template>
  <header
    class="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md"
  >
    <div class="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4">
      <NuxtLink to="/" class="flex items-center gap-2 font-bold">
        <span
          class="flex size-9 items-center justify-center rounded-full bg-primary text-lg text-primary-foreground"
        >
          🏀
        </span>
        <span class="text-lg leading-tight">
          全明星<span class="text-primary">週末籃球團</span>
        </span>
      </NuxtLink>

      <nav class="ml-auto hidden items-center gap-1 md:flex">
        <Button
          v-for="link in links"
          :key="link.to"
          as-child
          variant="ghost"
          size="sm"
          :class="
            isActive(link.to) ? 'text-primary font-semibold' : 'text-foreground'
          "
        >
          <NuxtLink :to="link.to">{{ link.label }}</NuxtLink>
        </Button>
      </nav>

      <div class="ml-auto flex items-center gap-1 md:ml-2">
        <DarkModeToggle />

        <Button as-child size="sm" class="hidden sm:inline-flex">
          <NuxtLink to="/events">立即報名</NuxtLink>
        </Button>

        <!-- 手機選單 -->
        <Sheet v-model:open="ui.mobileMenuOpen">
          <SheetTrigger as-child>
            <Button
              variant="ghost"
              size="icon"
              class="md:hidden"
              aria-label="開啟選單"
            >
              <Menu class="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" class="w-64">
            <SheetHeader>
              <SheetTitle>選單</SheetTitle>
            </SheetHeader>
            <nav class="mt-4 flex flex-col gap-1 px-2">
              <Button
                v-for="link in links"
                :key="link.to"
                as-child
                variant="ghost"
                class="justify-start"
                :class="isActive(link.to) ? 'text-primary font-semibold' : ''"
                @click="ui.mobileMenuOpen = false"
              >
                <NuxtLink :to="link.to">{{ link.label }}</NuxtLink>
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  </header>
</template>
