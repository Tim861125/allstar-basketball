import { asc, sql } from 'drizzle-orm'
import { db } from '~~/server/db'
import { events, monthlyStats, registrations } from '~~/server/db/schema'

export default defineEventHandler(async () => {
  const monthly = await db
    .select()
    .from(monthlyStats)
    .orderBy(asc(monthlyStats.month))

  const totalEventsRows = await db
    .select({ c: sql<number>`count(*)` })
    .from(events)
  const totalEvents = Number(totalEventsRows[0]?.c ?? 0)

  const totalAttendance = monthly.reduce((sum, m) => sum + m.attendance, 0)

  const totalRegistrationsRows = await db
    .select({ c: sql<number>`coalesce(sum(${registrations.partySize}), 0)` })
    .from(registrations)
  const totalRegistrations = Number(totalRegistrationsRows[0]?.c ?? 0)

  return {
    monthly,
    summary: {
      totalEvents,
      totalAttendance,
      activeMembers: 60,
      totalRegistrations,
    },
  }
})
