<script setup lang="ts">
import type { Venue } from '@/types'

const { data: venues } = await useFetch<Venue[]>('/api/venues')

useHead({ title: '場地資訊 | 全明星週末籃球團' })
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-12">
    <SectionHeading
      eyebrow="場地資訊"
      title="我們都在這些球場出沒"
      description="三座固定合作的球場，交通都方便。點開地圖就能導航，球場見！"
    />

    <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <VenueCard v-for="v in venues ?? []" :key="v.id" :venue="v" />
    </div>
  </div>
</template>
