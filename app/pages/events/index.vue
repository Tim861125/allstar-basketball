<script setup lang="ts">
import type { AppEvent } from '@/types'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const { data: upcoming } = await useFetch<AppEvent[]>('/api/events', {
  query: { status: 'upcoming' },
})
const { data: past } = await useFetch<AppEvent[]>('/api/events', {
  query: { status: 'past' },
})

useHead({ title: '活動場次 | 全明星週末籃球團' })
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-12">
    <SectionHeading
      eyebrow="活動場次"
      title="找一場來打球"
      description="所有場次採線上報名，額滿為止。第一次來的話推薦從「新手友善」場開始。"
    />

    <Tabs default-value="upcoming">
      <TabsList class="mb-6">
        <TabsTrigger value="upcoming">
          即將開始（{{ upcoming?.length ?? 0 }}）
        </TabsTrigger>
        <TabsTrigger value="past">
          已結束（{{ past?.length ?? 0 }}）
        </TabsTrigger>
      </TabsList>

      <TabsContent value="upcoming">
        <div
          v-if="upcoming?.length"
          class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <EventCard v-for="e in upcoming" :key="e.id" :event="e" />
        </div>
        <p v-else class="py-12 text-center text-muted-foreground">
          目前沒有開放報名的場次，敬請期待下一波公告！
        </p>
      </TabsContent>

      <TabsContent value="past">
        <div
          v-if="past?.length"
          class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <EventCard v-for="e in past" :key="e.id" :event="e" />
        </div>
        <p v-else class="py-12 text-center text-muted-foreground">
          還沒有已結束的場次紀錄。
        </p>
      </TabsContent>
    </Tabs>
  </div>
</template>
