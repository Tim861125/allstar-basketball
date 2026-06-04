<script setup lang="ts">
import { CalendarDays, Clock, MapPin, Users } from '@lucide/vue'
import type { AppEvent } from '@/types'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const props = defineProps<{ event: AppEvent }>()

const isPast = computed(() => props.event.status !== 'open')
</script>

<template>
  <Card class="flex flex-col overflow-hidden transition-shadow hover:shadow-lg">
    <CardHeader class="pb-3">
      <div class="flex items-start justify-between gap-2">
        <CardTitle class="text-lg">{{ event.title }}</CardTitle>
        <Badge variant="secondary" :class="levelBadgeClass(event.level)">
          {{ event.level }}
        </Badge>
      </div>
    </CardHeader>

    <CardContent class="flex-1 space-y-2 text-sm text-muted-foreground">
      <p class="flex items-center gap-2">
        <CalendarDays class="size-4 text-primary" />
        {{ formatDate(event.date) }}
      </p>
      <p class="flex items-center gap-2">
        <Clock class="size-4 text-primary" />
        {{ event.startTime }} – {{ event.endTime }}
      </p>
      <p class="flex items-center gap-2">
        <MapPin class="size-4 text-primary" />
        {{ event.venue?.name ?? '待定' }}
      </p>
      <p class="flex items-center gap-2">
        <Users class="size-4 text-primary" />
        <span v-if="isPast">已圓滿結束</span>
        <span v-else-if="event.isFull" class="font-medium text-destructive">
          已額滿（{{ event.filled }}/{{ event.capacity }}）
        </span>
        <span v-else>
          名額 {{ event.filled }}/{{ event.capacity }}．
          <span class="font-medium text-foreground">
            還剩 {{ event.spotsLeft }} 位
          </span>
        </span>
      </p>
    </CardContent>

    <CardFooter class="flex items-center justify-between border-t pt-4">
      <span class="text-sm font-semibold">
        <span v-if="event.fee > 0">NT$ {{ event.fee }}</span>
        <span v-else class="text-emerald-600">免費</span>
        <span class="text-xs font-normal text-muted-foreground"> / 人</span>
      </span>
      <Button as-child size="sm" :variant="isPast ? 'outline' : 'default'">
        <NuxtLink :to="`/events/${event.id}`">
          {{ isPast ? '看花絮' : event.isFull ? '查看詳情' : '我要報名' }}
        </NuxtLink>
      </Button>
    </CardFooter>
  </Card>
</template>
