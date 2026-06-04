import { asc, desc, eq } from 'drizzle-orm'
import { useDb } from '~~/server/db'
import { events, venues } from '~~/server/db/schema'
import { decorateEvent, getFilledMap } from '~~/server/utils/events'

export default defineEventHandler(async (event) => {
  const { status } = getQuery(event) as { status?: string }
  const db = useDb()

  const isPast = status === 'past'
  const rows = await db
    .select({ event: events, venue: venues })
    .from(events)
    .leftJoin(venues, eq(events.venueId, venues.id))
    .where(eq(events.status, isPast ? 'closed' : 'open'))
    .orderBy(isPast ? desc(events.date) : asc(events.date))

  const filledMap = await getFilledMap()

  return rows.map((r) =>
    decorateEvent(r.event, r.venue, filledMap.get(r.event.id) ?? 0),
  )
})
