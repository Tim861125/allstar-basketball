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
  try {
    const res = await $fetch('/api/registrations', {
      method: 'POST',
      body: { ...values, eventId: props.event.id },
    })
    toast.success('報名成功！', {
      description: `已為你保留 ${values.partySize} 個名額，球場見！剩餘 ${res.spotsLeft} 位。`,
    })
    resetForm()
    emit('success')
  } catch (err: unknown) {
    const e = err as { data?: { statusMessage?: string; message?: string } }
    toast.error('報名未完成', {
      description:
        e.data?.statusMessage || e.data?.message || '請稍後再試一次。',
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
