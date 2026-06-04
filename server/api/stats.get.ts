import { asc, sql } from 'drizzle-orm'
import { useDb } from '~~/server/db'
import { events, monthlyStats, registrations } from '~~/server/db/schema'

export default defineEventHandler(async () => {
  const db = useDb()

  const monthly = await db
    .select()
    .from(monthlyStats)
    .orderBy(asc(monthlyStats.month))

  const totalEventsRow = await db
    .select({ c: sql<number>`count(*)` })
    .from(events)
    .get()

  const totalAttendance = monthly.reduce((sum, m) => sum + m.attendance, 0)

  const totalRegistrationsRow = await db
    .select({ c: sql<number>`coalesce(sum(${registrations.partySize}), 0)` })
    .from(registrations)
    .get()

  return {
    monthly,
    summary: {
      totalEvents: Number(totalEventsRow?.c ?? 0),
      totalAttendance,
      activeMembers: 60,
      totalRegistrations: Number(totalRegistrationsRow?.c ?? 0),
    },
  }
})
