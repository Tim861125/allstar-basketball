<script setup lang="ts">
import { MapPin, Train } from '@lucide/vue'
import type { Venue } from '@/types'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const props = defineProps<{ venue: Venue }>()

const facilityList = computed(() => props.venue.facilities.split(','))
</script>

<template>
  <Card class="overflow-hidden">
    <div class="aspect-video overflow-hidden bg-muted">
      <iframe
        :src="venue.mapEmbed"
        class="size-full border-0"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        :title="`${venue.name} 地圖`"
      />
    </div>
    <CardHeader class="pb-3">
      <CardTitle class="text-lg">{{ venue.name }}</CardTitle>
      <Badge variant="outline" class="w-fit">{{ venue.district }}</Badge>
    </CardHeader>
    <CardContent class="space-y-2 text-sm text-muted-foreground">
      <p class="flex items-start gap-2">
        <MapPin class="mt-0.5 size-4 shrink-0 text-primary" />
        {{ venue.address }}
      </p>
      <p class="flex items-start gap-2">
        <Train class="mt-0.5 size-4 shrink-0 text-primary" />
        {{ venue.transport }}
      </p>
      <div class="flex flex-wrap gap-1.5 pt-1">
        <Badge
          v-for="f in facilityList"
          :key="f"
          variant="secondary"
          class="font-normal"
        >
          {{ f }}
        </Badge>
      </div>
    </CardContent>
  </Card>
</template>
