<script setup lang="ts">
import { AtSign, Mail, MessageCircle, Phone } from '@lucide/vue'
import type { Faq } from '@/types'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const { data: faqs } = await useFetch<Faq[]>('/api/faqs')

useHead({ title: '常見問答 | 全明星週末籃球團' })
</script>

<template>
  <div class="mx-auto max-w-3xl px-4 py-12">
    <SectionHeading
      center
      eyebrow="常見問答"
      title="第一次來，有點緊張？"
      description="把大家最常問的問題整理在這，看完還有疑問歡迎直接聯絡我們。"
    />

    <Accordion
      v-if="faqs?.length"
      type="single"
      collapsible
      class="w-full"
      :default-value="`faq-${faqs[0]?.id}`"
    >
      <AccordionItem v-for="f in faqs" :key="f.id" :value="`faq-${f.id}`">
        <AccordionTrigger class="text-left text-base">
          {{ f.question }}
        </AccordionTrigger>
        <AccordionContent class="text-muted-foreground">
          {{ f.answer }}
        </AccordionContent>
      </AccordionItem>
    </Accordion>

    <!-- 聯絡 -->
    <Card class="mt-12 border-primary/30 bg-primary/5">
      <CardContent class="p-6 text-center">
        <MessageCircle class="mx-auto size-8 text-primary" />
        <h3 class="mt-3 text-lg font-bold">還有其他問題？</h3>
        <p class="mt-1 text-sm text-muted-foreground">
          直接私訊或來電，我們很樂意回答，也歡迎先來看一場！
        </p>
        <div class="mt-5 flex flex-wrap justify-center gap-3">
          <Button variant="outline" size="sm">
            <Phone class="size-4" /> 0900-123-456
          </Button>
          <Button variant="outline" size="sm">
            <Mail class="size-4" /> hi@allstarhoops.tw
          </Button>
          <Button variant="outline" size="sm">
            <AtSign class="size-4" /> @allstar.hoops
          </Button>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
