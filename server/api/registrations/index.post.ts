import { eq } from 'drizzle-orm'
import { db } from '~~/server/db'
import { events, registrations } from '~~/server/db/schema'
import { getFilledForEvent } from '~~/server/utils/events'
import { registrationSchema } from '~~/shared/registration'
import { z } from 'zod'

const bodySchema = registrationSchema.extend({
  eventId: z.coerce.number().int().positive(),
})

export default defineEventHandler(async (event) => {
  const raw = await readBody(event)
  const parsed = bodySchema.safeParse(raw)

  if (!parsed.success) {
    throw createError({
      statusCode: 422,
      statusMessage: '報名資料有誤',
      data: parsed.error.flatten().fieldErrors,
    })
  }

  const input = parsed.data

  // 確認場次存在且開放報名
  const target = db
    .select()
    .from(events)
    .where(eq(events.id, input.eventId))
    .get()

  if (!target) {
    throw createError({ statusCode: 404, statusMessage: '找不到這個場次' })
  }
  if (target.status !== 'open') {
    throw createError({ statusCode: 409, statusMessage: '這個場次已結束報名' })
  }

  // 在交易中再次檢查名額，避免併發超賣
  return db.transaction((tx) => {
    const filled = getFilledForEvent(input.eventId)
    const spotsLeft = target.capacity - filled

    if (input.partySize > spotsLeft) {
      throw createError({
        statusCode: 409,
        statusMessage:
          spotsLeft <= 0
            ? '這個場次已額滿'
            : `名額不足，目前僅剩 ${spotsLeft} 個名額`,
      })
    }

    const inserted = tx
      .insert(registrations)
      .values({
        eventId: input.eventId,
        name: input.name,
        phone: input.phone,
        email: input.email ?? '',
        partySize: input.partySize,
        level: input.level,
        note: input.note ?? '',
      })
      .returning()
      .get()

    return {
      ok: true,
      registration: inserted,
      spotsLeft: spotsLeft - input.partySize,
    }
  })
})
