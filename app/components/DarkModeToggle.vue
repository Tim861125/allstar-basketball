<script setup lang="ts">
import { Moon, Sun } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { useUiStore } from '@/stores/ui'

const ui = useUiStore()
</script>

<template>
  <Button
    variant="ghost"
    size="icon"
    aria-label="切換深淺色模式"
    @click="ui.toggleDark()"
  >
    <ClientOnly>
      <Moon v-if="ui.isDark" class="size-5" />
      <Sun v-else class="size-5" />
      <template #fallback>
        <Sun class="size-5" />
      </template>
    </ClientOnly>
  </Button>
</template>
