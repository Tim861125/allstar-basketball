import { asc, sql } from 'drizzle-orm'
import { db } from '~~/server/db'
import { events, monthlyStats, registrations } from '~~/server/db/schema'

export default defineEventHandler(() => {
  const monthly = db
    .select()
    .from(monthlyStats)
    .orderBy(asc(monthlyStats.month))
    .all()

  const totalEvents =
    db
      .select({ c: sql<number>`count(*)` })
      .from(events)
      .get()?.c ?? 0

  const totalAttendance = monthly.reduce((sum, m) => sum + m.attendance, 0)

  const totalRegistrations =
    db
      .select({ c: sql<number>`coalesce(sum(${registrations.partySize}), 0)` })
      .from(registrations)
      .get()?.c ?? 0

  return {
    monthly,
    summary: {
      totalEvents: Number(totalEvents),
      totalAttendance,
      activeMembers: 60,
      totalRegistrations: Number(totalRegistrations),
    },
  }
})
