import { z } from 'zod'

export const registrationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, '請輸入姓名（至少 2 個字）')
    .max(20, '姓名太長了'),
  phone: z
    .string()
    .trim()
    .regex(/^09\d{8}$/, '請輸入正確的手機號碼（09 開頭共 10 碼）'),
  email: z
    .string()
    .trim()
    .email('Email 格式不正確')
    .or(z.literal(''))
    .optional(),
  partySize: z.coerce
    .number()
    .int()
    .min(1, '至少 1 人')
    .max(6, '單次最多報名 6 人'),
  level: z.enum(['新手友善', '一般', '進階']),
  note: z.string().trim().max(200, '備註太長了').optional(),
})

export type RegistrationInput = z.infer<typeof registrationSchema>
