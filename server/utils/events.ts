import { eq, sql } from 'drizzle-orm'
import { useDb } from '../db'
import { registrations } from '../db/schema'
import type { EventRow, Venue } from '../db/schema'

/** 取得每個場次目前已報名人數（partySize 加總）的對照表 */
export async function getFilledMap() {
  const db = useDb()
  const rows = await db
    .select({
      eventId: registrations.eventId,
      filled: sql<number>`coalesce(sum(${registrations.partySize}), 0)`,
    })
    .from(registrations)
    .groupBy(registrations.eventId)

  const map = new Map<number, number>()
  for (const r of rows) map.set(r.eventId, Number(r.filled))
  return map
}

/** 單一場次已報名人數 */
export async function getFilledForEvent(eventId: number) {
  const db = useDb()
  const row = await db
    .select({
      filled: sql<number>`coalesce(sum(${registrations.partySize}), 0)`,
    })
    .from(registrations)
    .where(eq(registrations.eventId, eventId))
    .get()
  return Number(row?.filled ?? 0)
}

/** 場次 + 場地 + 名額資訊 */
export function decorateEvent(
  event: EventRow,
  venue: Venue | null,
  filled: number,
) {
  const spotsLeft = Math.max(0, event.capacity - filled)
  return {
    ...event,
    venue,
    filled,
    spotsLeft,
    isFull: spotsLeft === 0,
  }
}
