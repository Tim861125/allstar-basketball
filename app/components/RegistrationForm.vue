<script setup lang="ts">
import { toTypedSchema } from '@vee-validate/zod'
import { useForm } from 'vee-validate'
import { toast } from 'vue-sonner'
import type { AppEvent } from '@/types'
import { Button } from '@/components/ui/button'
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { registrationSchema } from '~~/shared/registration'

const props = defineProps<{ event: AppEvent }>()
const emit = defineEmits<{ success: [] }>()

// 靜態站沒有後端，報名改送到 Google Apps Script Web App（寫進 Google Sheet）。
// 端點由 NUXT_PUBLIC_REGISTRATION_ENDPOINT 環境變數注入，設定方式見 DEPLOY.md。
const registrationEndpoint = useRuntimeConfig().public.registrationEndpoint

const { handleSubmit, isSubmitting, resetForm } = useForm({
  validationSchema: toTypedSchema(registrationSchema),
  initialValues: {
    name: '',
    phone: '',
    email: '',
    partySize: 1,
    level: props.event.level === '進階' ? '進階' : '一般',
    note: '',
  },
})

const onSubmit = handleSubmit(async (values) => {
  if (!registrationEndpoint) {
    toast.error('報名功能尚未設定', {
      description: '請聯絡管理員（缺少報名端點設定）。',
    })
    return
  }

  try {
    // 用 text/plain 避免觸發 CORS preflight（Apps Script 不處理 OPTIONS）；
    // 後端用 e.postData.contents 解析 JSON。
    const res = await fetch(registrationEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        ...values,
        eventId: props.event.id,
        eventTitle: props.event.title,
      }),
    })
    const result = await res.json().catch(() => ({ ok: true }))
    if (result.ok === false) {
      throw new Error(result.error || '報名失敗')
    }

    toast.success('報名成功！', {
      description: `已收到你的報名（${values.partySize} 位），我們會在球場見！`,
    })
    resetForm()
    emit('success')
  } catch (err: unknown) {
    const e = err as { message?: string }
    toast.error('報名未完成', {
      description: e.message || '網路狀況不穩，請稍後再試一次。',
    })
  }
})

const levels = ['新手友善', '一般', '進階']
</script>

<template>
  <form class="space-y-4" @submit="onSubmit">
    <FormField v-slot="{ componentField }" name="name">
      <FormItem>
        <FormLabel>姓名 / 暱稱</FormLabel>
        <FormControl>
          <Input placeholder="例如：阿翔" v-bind="componentField" />
        </FormControl>
        <FormMessage />
      </FormItem>
    </FormField>

    <div class="grid gap-4 sm:grid-cols-2">
      <FormField v-slot="{ componentField }" name="phone">
        <FormItem>
          <FormLabel>手機號碼</FormLabel>
          <FormControl>
            <Input
              type="tel"
              placeholder="0912345678"
              v-bind="componentField"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <FormField v-slot="{ componentField }" name="email">
        <FormItem>
          <FormLabel>Email（選填）</FormLabel>
          <FormControl>
            <Input
              type="email"
              placeholder="you@example.com"
              v-bind="componentField"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>
    </div>

    <div class="grid gap-4 sm:grid-cols-2">
      <FormField v-slot="{ componentField }" name="partySize">
        <FormItem>
          <FormLabel>報名人數</FormLabel>
          <FormControl>
            <Input type="number" min="1" max="6" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <FormField v-slot="{ componentField }" name="level">
        <FormItem>
          <FormLabel>自評程度</FormLabel>
          <Select v-bind="componentField">
            <FormControl>
              <SelectTrigger>
                <SelectValue placeholder="選擇程度" />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              <SelectItem v-for="l in levels" :key="l" :value="l">
                {{ l }}
              </SelectItem>
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      </FormField>
    </div>

    <FormField v-slot="{ componentField }" name="note">
      <FormItem>
        <FormLabel>備註（選填）</FormLabel>
        <FormControl>
          <Textarea
            placeholder="想說的話、同行球友、特殊需求…"
            rows="3"
            v-bind="componentField"
          />
        </FormControl>
        <FormMessage />
      </FormItem>
    </FormField>

    <Button
      type="submit"
      class="w-full"
      size="lg"
      :disabled="isSubmitting || event.isFull"
    >
      <span v-if="event.isFull">此場次已額滿</span>
      <span v-else-if="isSubmitting">送出中…</span>
      <span v-else>確認報名</span>
    </Button>
  </form>
</template>
