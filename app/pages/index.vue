<script setup lang="ts">
import {
  ArrowRight,
  CalendarCheck,
  HeartHandshake,
  Sparkles,
  Trophy,
  UsersRound,
} from '@lucide/vue'
import type { AppEvent, GalleryPhoto, Stats } from '@/types'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const { data: upcoming } = await useFetch<AppEvent[]>('/api/events', {
  query: { status: 'upcoming' },
})
const { data: stats } = await useFetch<Stats>('/api/stats')
const { data: photos } = await useFetch<GalleryPhoto[]>('/api/gallery')

const nextEvent = computed(() => upcoming.value?.[0] ?? null)
const restEvents = computed(() => upcoming.value?.slice(1, 4) ?? [])
const previewPhotos = computed(() => photos.value?.slice(0, 6) ?? [])

const features = [
  {
    icon: HeartHandshake,
    title: '不分程度',
    desc: '從沒摸過球到老球皮都歡迎，新手友善場有教練帶基礎。',
  },
  {
    icon: CalendarCheck,
    title: '每週固定',
    desc: '週末固定揪球，行程好安排，臨時想動也找得到場。',
  },
  {
    icon: UsersRound,
    title: '好交朋友',
    desc: '現場分隊、賽後聚餐，認識一群一樣愛打球的夥伴。',
  },
  {
    icon: Trophy,
    title: '輕鬆又熱血',
    desc: '友誼為主、勝負為輔，偶爾辦投籃挑戰賽增添樂趣。',
  },
]
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative overflow-hidden border-b">
      <div
        class="absolute inset-0 -z-10 bg-gradient-to-br from-primary/15 via-background to-background"
      />
      <div
        class="absolute -right-24 -top-24 -z-10 size-96 rounded-full bg-primary/20 blur-3xl"
      />
      <div class="mx-auto max-w-6xl px-4 py-20 sm:py-28">
        <div class="max-w-2xl">
          <span
            class="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary"
          >
            <Sparkles class="size-4" /> 台北・每週末固定揪球
          </span>
          <h1
            class="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl"
          >
            這個週末，<br />
            一起<span class="text-primary">打場好球</span>吧！
          </h1>
          <p class="mt-5 text-lg text-muted-foreground">
            全明星週末籃球團是一群熱愛籃球的朋友組成的固定約球社團。
            不論你是想流汗、想進步、還是想認識球友，這裡都有你的位置。
          </p>
          <div class="mt-8 flex flex-wrap gap-3">
            <Button as-child size="lg">
              <NuxtLink to="/events">
                報名下一場 <ArrowRight class="size-4" />
              </NuxtLink>
            </Button>
            <Button as-child size="lg" variant="outline">
              <NuxtLink to="/about">了解我們</NuxtLink>
            </Button>
          </div>
        </div>
      </div>
    </section>

    <div class="mx-auto max-w-6xl px-4">
      <!-- 下一場 + 近期場次 -->
      <section class="py-16">
        <SectionHeading
          eyebrow="活動場次"
          title="即將開打"
          description="挑一場喜歡的，線上報名後現場分隊就能上場。"
        />

        <div v-if="nextEvent" class="grid gap-6 lg:grid-cols-3">
          <Card
            class="overflow-hidden border-primary/40 bg-primary/5 lg:col-span-1"
          >
            <CardContent class="flex h-full flex-col justify-between p-6">
              <div>
                <span class="text-sm font-semibold text-primary">下一場</span>
                <h3 class="mt-1 text-2xl font-bold">{{ nextEvent.title }}</h3>
                <p class="mt-3 text-muted-foreground">
                  {{ formatDate(nextEvent.date) }}<br />
                  {{ nextEvent.startTime }} – {{ nextEvent.endTime }}<br />
                  📍 {{ nextEvent.venue?.name }}
                </p>
              </div>
              <Button as-child class="mt-6 w-fit">
                <NuxtLink :to="`/events/${nextEvent.id}`">
                  我要報名 <ArrowRight class="size-4" />
                </NuxtLink>
              </Button>
            </CardContent>
          </Card>

          <div class="grid gap-6 sm:grid-cols-2 lg:col-span-2">
            <EventCard v-for="e in restEvents" :key="e.id" :event="e" />
          </div>
        </div>

        <p v-else class="text-muted-foreground">近期暫無場次，敬請期待！</p>

        <div class="mt-8 text-center">
          <Button as-child variant="ghost">
            <NuxtLink to="/events">
              查看所有場次 <ArrowRight class="size-4" />
            </NuxtLink>
          </Button>
        </div>
      </section>

      <!-- 特色 -->
      <section class="py-16">
        <SectionHeading
          center
          eyebrow="為什麼選我們"
          title="輕鬆打球，認真交朋友"
        />
        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Card v-for="f in features" :key="f.title" class="text-center">
            <CardContent class="p-6">
              <div
                class="mx-auto flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary"
              >
                <component :is="f.icon" class="size-6" />
              </div>
              <h3 class="mt-4 font-semibold">{{ f.title }}</h3>
              <p class="mt-2 text-sm text-muted-foreground">{{ f.desc }}</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <!-- 社團數據 -->
      <section v-if="stats" class="py-16">
        <SectionHeading
          eyebrow="社團數據"
          title="越打越多人"
          description="近半年每月出席人次穩定成長，氣氛越來越熱絡。"
        />
        <Card>
          <CardContent class="grid gap-8 p-6 lg:grid-cols-[1fr_1.4fr]">
            <div class="grid grid-cols-2 gap-4 self-center">
              <div class="rounded-xl bg-muted/50 p-5">
                <p class="text-3xl font-extrabold text-primary">
                  {{ stats.summary.totalAttendance }}
                </p>
                <p class="mt-1 text-sm text-muted-foreground">半年總出席人次</p>
              </div>
              <div class="rounded-xl bg-muted/50 p-5">
                <p class="text-3xl font-extrabold text-primary">
                  {{ stats.summary.activeMembers }}+
                </p>
                <p class="mt-1 text-sm text-muted-foreground">活躍球友</p>
              </div>
              <div class="rounded-xl bg-muted/50 p-5">
                <p class="text-3xl font-extrabold text-primary">
                  {{ stats.summary.totalEvents }}
                </p>
                <p class="mt-1 text-sm text-muted-foreground">累積開團場次</p>
              </div>
              <div class="rounded-xl bg-muted/50 p-5">
                <p class="text-3xl font-extrabold text-primary">3</p>
                <p class="mt-1 text-sm text-muted-foreground">固定合作球場</p>
              </div>
            </div>
            <div>
              <p class="mb-2 text-sm font-medium text-muted-foreground">
                每月出席人次
              </p>
              <AttendanceChart :data="stats.monthly" />
            </div>
          </CardContent>
        </Card>
      </section>

      <!-- 相簿預覽 -->
      <section class="py-16">
        <SectionHeading eyebrow="相片花絮" title="球場上的精彩瞬間" />
        <div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <NuxtLink
            v-for="p in previewPhotos"
            :key="p.id"
            to="/gallery"
            class="group aspect-square overflow-hidden rounded-xl bg-muted"
          >
            <img
              :src="p.url"
              :alt="p.caption"
              loading="lazy"
              class="size-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </NuxtLink>
        </div>
        <div class="mt-8 text-center">
          <Button as-child variant="ghost">
            <NuxtLink to="/gallery">
              看更多花絮 <ArrowRight class="size-4" />
            </NuxtLink>
          </Button>
        </div>
      </section>
    </div>
  </div>
</template>
