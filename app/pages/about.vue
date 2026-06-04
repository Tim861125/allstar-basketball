<script setup lang="ts">
import { CalendarClock, ClipboardList, Coins, Quote } from '@lucide/vue'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

useHead({ title: '關於我們 | 全明星週末籃球團' })

const schedule = [
  { day: '週六上午', time: '09:00–12:00', type: '友誼賽（一般）' },
  { day: '週六晚上', time: '19:00–22:00', type: '對抗賽（進階／全場）' },
  { day: '週日下午', time: '14:00–17:00', type: '新手友善場' },
]

const rules = [
  '尊重每位球友，友善溝通、不嗆聲、不情緒性犯規。',
  '準時到場熱身，遲到超過 30 分鐘的名額可能釋出給候補。',
  '量力而為，受傷風險自負，建議自行投保意外險。',
  '愛護場地，離場前一起收拾、把垃圾帶走。',
  '新手請放心發問，老球友請多幫忙帶。',
]

const coaches = [
  { name: '阿翔', role: '創團團長', note: '打球 15 年，最愛助攻。' },
  { name: 'Coach Lin', role: '新手場教練', note: '專帶基礎運球與上籃。' },
  { name: '小美', role: '活動企劃', note: '負責揪團、聚餐與花絮。' },
]
</script>

<template>
  <div class="mx-auto max-w-5xl px-4 py-12">
    <SectionHeading
      eyebrow="關於我們"
      title="一群只是想好好打球的人"
      description="全明星週末籃球團成立於 2023 年，從幾個同事約球開始，慢慢變成每週固定、來自各行各業的籃球社團。"
    />

    <!-- 理念 -->
    <Card class="mb-10 border-primary/30 bg-primary/5">
      <CardContent class="flex gap-4 p-6">
        <Quote class="size-8 shrink-0 text-primary" />
        <p class="text-lg leading-relaxed">
          「我們相信打球不該有門檻。不管你是運球還會掉、還是能拉竿上籃，
          只要你願意流汗、願意傳球、願意交朋友，這裡就是你的主場。」
        </p>
      </CardContent>
    </Card>

    <!-- 固定時間 -->
    <section class="mb-10">
      <h3 class="mb-4 flex items-center gap-2 text-xl font-bold">
        <CalendarClock class="size-5 text-primary" /> 固定打球時間
      </h3>
      <div class="grid gap-4 sm:grid-cols-3">
        <Card v-for="s in schedule" :key="s.day">
          <CardHeader class="pb-2">
            <CardTitle class="text-base">{{ s.day }}</CardTitle>
          </CardHeader>
          <CardContent class="text-sm text-muted-foreground">
            <p class="text-lg font-semibold text-foreground">{{ s.time }}</p>
            <p class="mt-1">{{ s.type }}</p>
          </CardContent>
        </Card>
      </div>
      <p class="mt-3 text-sm text-muted-foreground">
        ＊實際場次與場地以
        <NuxtLink to="/events" class="text-primary underline"
          >活動場次</NuxtLink
        >
        頁公告為準。
      </p>
    </section>

    <div class="grid gap-10 md:grid-cols-2">
      <!-- 規則 -->
      <section>
        <h3 class="mb-4 flex items-center gap-2 text-xl font-bold">
          <ClipboardList class="size-5 text-primary" /> 打球規則
        </h3>
        <ul class="space-y-3">
          <li
            v-for="(r, i) in rules"
            :key="i"
            class="flex gap-3 text-sm text-muted-foreground"
          >
            <span
              class="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary"
            >
              {{ i + 1 }}
            </span>
            {{ r }}
          </li>
        </ul>
      </section>

      <!-- 收費 -->
      <section>
        <h3 class="mb-4 flex items-center gap-2 text-xl font-bold">
          <Coins class="size-5 text-primary" /> 收費方式
        </h3>
        <Card>
          <CardContent class="space-y-3 p-6 text-sm">
            <p>
              採<span class="font-semibold text-foreground">單場計費</span
              >，無入會費、無月費。每場依場地收取
              <span class="font-semibold text-primary">100～180 元</span>
              場地費。
            </p>
            <ul class="space-y-1 text-muted-foreground">
              <li>・新手友善場：NT$ 100 / 人</li>
              <li>・一般友誼賽：NT$ 120～150 / 人</li>
              <li>・進階全場賽：NT$ 180 / 人</li>
            </ul>
            <p class="text-muted-foreground">
              現場以現金或行動支付付款，費用全數用於場租與公用籃球、簡易補給。
            </p>
          </CardContent>
        </Card>
      </section>
    </div>

    <!-- 團隊 -->
    <section class="mt-12">
      <h3 class="mb-4 text-xl font-bold">籌備團隊</h3>
      <div class="grid gap-4 sm:grid-cols-3">
        <Card v-for="c in coaches" :key="c.name">
          <CardContent class="flex items-center gap-4 p-5">
            <Avatar class="size-12">
              <AvatarFallback class="bg-primary/10 text-primary">
                {{ c.name.slice(0, 1) }}
              </AvatarFallback>
            </Avatar>
            <div>
              <p class="font-semibold">{{ c.name }}</p>
              <p class="text-xs text-primary">{{ c.role }}</p>
              <p class="mt-0.5 text-xs text-muted-foreground">{{ c.note }}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  </div>
</template>
