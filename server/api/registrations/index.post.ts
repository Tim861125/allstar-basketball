import { eq, sql } from 'drizzle-orm'
import { db } from '~~/server/db'
import { events, registrations } from '~~/server/db/schema'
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

  // 在交易中鎖住該場次列（SELECT … FOR UPDATE），序列化同場次的併發報名，
  // 再重新計算名額，徹底避免超賣。
  return await db.transaction(async (tx) => {
    const targetRows = await tx
      .select()
      .from(events)
      .where(eq(events.id, input.eventId))
      .for('update')
    const target = targetRows[0]

    if (!target) {
      throw createError({ statusCode: 404, statusMessage: '找不到這個場次' })
    }
    if (target.status !== 'open') {
      throw createError({ statusCode: 409, statusMessage: '這個場次已結束報名' })
    }

    const filledRows = await tx
      .select({
        filled: sql<number>`coalesce(sum(${registrations.partySize}), 0)`,
      })
      .from(registrations)
      .where(eq(registrations.eventId, input.eventId))
    const filled = Number(filledRows[0]?.filled ?? 0)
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

    const insertedRows = await tx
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

    return {
      ok: true,
      registration: insertedRows[0],
      spotsLeft: spotsLeft - input.partySize,
    }
  })
})
