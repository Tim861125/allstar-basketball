<script setup lang="ts">
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  DollarSign,
  MapPin,
  Train,
  Users,
} from '@lucide/vue'
import type { AppEvent } from '@/types'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const route = useRoute()
const id = computed(() => route.params.id as string)

const { data: event } = await useFetch<AppEvent>(
  () => `/api/events/${id.value}`,
)

// 靜態站沒有即時後端：報名已送往 Google Sheet，頁面名額為建置時的快照，
// 不需要（也無法）重新向 API 取數。
const onRegistered = () => {}

if (!event.value) {
  throw createError({ statusCode: 404, statusMessage: '找不到這個場次' })
}

const isPast = computed(() => event.value?.status !== 'open')
const fillPct = computed(() =>
  event.value
    ? Math.min(
        100,
        Math.round((event.value.filled / event.value.capacity) * 100),
      )
    : 0,
)

watchEffect(() => {
  if (event.value) useHead({ title: `${event.value.title} | 全明星週末籃球團` })
})
</script>

<template>
  <div v-if="event" class="mx-auto max-w-5xl px-4 py-12">
    <Button as-child variant="ghost" size="sm" class="mb-6">
      <NuxtLink to="/events">
        <ArrowLeft class="size-4" /> 返回場次列表
      </NuxtLink>
    </Button>

    <div class="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
      <!-- 場次資訊 -->
      <div>
        <div class="flex flex-wrap items-center gap-3">
          <h1 class="text-3xl font-bold">{{ event.title }}</h1>
          <Badge variant="secondary" :class="levelBadgeClass(event.level)">
            {{ event.level }}
          </Badge>
          <Badge v-if="isPast" variant="outline">已結束</Badge>
        </div>

        <div class="mt-6 grid gap-4 sm:grid-cols-2">
          <div class="flex items-center gap-3">
            <CalendarDays class="size-5 text-primary" />
            <div>
              <p class="text-xs text-muted-foreground">日期</p>
              <p class="font-medium">{{ formatDate(event.date) }}</p>
            </div>
          </div>
          <div class="flex items-center gap-3">
            <Clock class="size-5 text-primary" />
            <div>
              <p class="text-xs text-muted-foreground">時間</p>
              <p class="font-medium">
                {{ event.startTime }} – {{ event.endTime }}
              </p>
            </div>
          </div>
          <div class="flex items-center gap-3">
            <DollarSign class="size-5 text-primary" />
            <div>
              <p class="text-xs text-muted-foreground">費用</p>
              <p class="font-medium">
                {{ event.fee > 0 ? `NT$ ${event.fee} / 人` : '免費' }}
              </p>
            </div>
          </div>
          <div class="flex items-center gap-3">
            <Users class="size-5 text-primary" />
            <div>
              <p class="text-xs text-muted-foreground">名額</p>
              <p class="font-medium">
                {{ event.filled }} / {{ event.capacity }} 人
              </p>
            </div>
          </div>
        </div>

        <!-- 名額進度條 -->
        <div class="mt-6">
          <div class="mb-1 flex justify-between text-sm">
            <span class="text-muted-foreground">報名進度</span>
            <span
              :class="
                event.isFull ? 'font-medium text-destructive' : 'text-primary'
              "
            >
              {{ event.isFull ? '已額滿' : `還剩 ${event.spotsLeft} 位` }}
            </span>
          </div>
          <div class="h-2.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              class="h-full rounded-full bg-primary transition-all"
              :style="{ width: `${fillPct}%` }"
            />
          </div>
        </div>

        <p v-if="event.notes" class="mt-6 rounded-lg bg-muted/50 p-4 text-sm">
          📋 {{ event.notes }}
        </p>

        <!-- 場地 -->
        <Card v-if="event.venue" class="mt-6 overflow-hidden">
          <div class="aspect-video bg-muted">
            <iframe
              :src="event.venue.mapEmbed"
              class="size-full border-0"
              loading="lazy"
              :title="`${event.venue.name} 地圖`"
            />
          </div>
          <CardContent class="space-y-2 p-4 text-sm">
            <p class="font-semibold">{{ event.venue.name }}</p>
            <p class="flex items-start gap-2 text-muted-foreground">
              <MapPin class="mt-0.5 size-4 shrink-0 text-primary" />
              {{ event.venue.address }}
            </p>
            <p class="flex items-start gap-2 text-muted-foreground">
              <Train class="mt-0.5 size-4 shrink-0 text-primary" />
              {{ event.venue.transport }}
            </p>
          </CardContent>
        </Card>
      </div>

      <!-- 報名 -->
      <div>
        <Card class="lg:sticky lg:top-20">
          <CardHeader>
            <CardTitle>{{ isPast ? '這場已結束' : '線上報名' }}</CardTitle>
          </CardHeader>
          <CardContent>
            <p v-if="isPast" class="text-sm text-muted-foreground">
              這個場次已經結束囉，到
              <NuxtLink to="/gallery" class="text-primary underline"
                >相片花絮</NuxtLink
              >
              回味當天，或到
              <NuxtLink to="/events" class="text-primary underline"
                >活動場次</NuxtLink
              >
              報名下一場！
            </p>
            <RegistrationForm
              v-else
              :event="event"
              @success="onRegistered"
            />
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
</template>
