<script setup lang="ts">
import { VisArea, VisAxis, VisLine, VisXYContainer } from '@unovis/vue'

const props = defineProps<{
  data: { month: string; attendance: number }[]
}>()

type Datum = { month: string; attendance: number }

const x = (_d: Datum, i: number) => i
const y = (d: Datum) => d.attendance

const xTickFormat = (i: number) => {
  const item = props.data[i]
  return item ? formatMonth(item.month) : ''
}
</script>

<template>
  <ClientOnly>
    <VisXYContainer
      :data="data"
      :height="260"
      :margin="{ left: 8, right: 8, top: 8 }"
    >
      <VisArea
        :x="x"
        :y="y"
        color="var(--color-chart-1)"
        :opacity="0.14"
        curve-type="basis"
      />
      <VisLine
        :x="x"
        :y="y"
        color="var(--color-chart-1)"
        :line-width="3"
        curve-type="basis"
      />
      <VisAxis
        type="x"
        :tick-format="xTickFormat"
        :num-ticks="data.length"
        :grid-line="false"
        :domain-line="false"
      />
      <VisAxis type="y" :num-ticks="4" :grid-line="true" :domain-line="false" />
    </VisXYContainer>
    <template #fallback>
      <div
        class="flex h-[260px] items-center justify-center text-muted-foreground"
      >
        圖表載入中…
      </div>
    </template>
  </ClientOnly>
</template>
