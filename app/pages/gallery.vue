<script setup lang="ts">
import type { GalleryPhoto } from '@/types'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'

const { data: photos } = await useFetch<GalleryPhoto[]>('/api/gallery')

useHead({ title: '相片花絮 | 全明星週末籃球團' })
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-12">
    <SectionHeading
      eyebrow="相片花絮"
      title="球場上的每個瞬間"
      description="揮汗、歡笑、好球與好朋友 — 一起回顧這些日子的精彩畫面。"
    />

    <!-- 輪播 -->
    <Carousel
      v-if="photos?.length"
      class="mx-auto mb-12 w-full"
      :opts="{ loop: true }"
    >
      <CarouselContent>
        <CarouselItem
          v-for="p in photos"
          :key="p.id"
          class="md:basis-1/2 lg:basis-1/3"
        >
          <div class="overflow-hidden rounded-xl">
            <div class="relative aspect-[4/3] bg-muted">
              <img
                :src="p.url"
                :alt="p.caption"
                loading="lazy"
                class="size-full object-cover"
              />
              <div
                class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3"
              >
                <p class="text-sm text-white">{{ p.caption }}</p>
              </div>
            </div>
          </div>
        </CarouselItem>
      </CarouselContent>
      <CarouselPrevious class="hidden sm:flex" />
      <CarouselNext class="hidden sm:flex" />
    </Carousel>

    <!-- 相片牆 -->
    <div class="columns-2 gap-4 sm:columns-3 lg:columns-4">
      <figure
        v-for="p in photos ?? []"
        :key="p.id"
        class="group mb-4 break-inside-avoid overflow-hidden rounded-xl bg-muted"
      >
        <img
          :src="p.url"
          :alt="p.caption"
          loading="lazy"
          class="w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <figcaption class="p-2 text-xs text-muted-foreground">
          {{ p.caption }}
        </figcaption>
      </figure>
    </div>
  </div>
</template>
