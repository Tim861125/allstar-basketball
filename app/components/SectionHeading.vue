<script setup lang="ts">
defineProps<{
  eyebrow?: string
  title: string
  description?: string
  center?: boolean
}>()
</script>

<template>
  <div :class="['mb-8', center ? 'text-center' : '']">
    <p
      v-if="eyebrow"
      class="mb-2 text-sm font-semibold uppercase tracking-wider text-primary"
    >
      {{ eyebrow }}
    </p>
    <h2 class="text-2xl font-bold tracking-tight sm:text-3xl">{{ title }}</h2>
    <p
      v-if="description"
      :class="[
        'mt-2 text-muted-foreground',
        center ? 'mx-auto max-w-2xl' : 'max-w-2xl',
      ]"
    >
      {{ description }}
    </p>
  </div>
</template>
