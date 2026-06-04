import { eq } from 'drizzle-orm'
import { db } from '~~/server/db'
import { events, venues } from '~~/server/db/schema'
import { decorateEvent, getFilledForEvent } from '~~/server/utils/events'

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'))
  if (!Number.isInteger(id)) {
    throw createError({ statusCode: 400, statusMessage: '場次編號錯誤' })
  }

  const rows = await db
    .select({ event: events, venue: venues })
    .from(events)
    .leftJoin(venues, eq(events.venueId, venues.id))
    .where(eq(events.id, id))
    .limit(1)

  const row = rows[0]
  if (!row) {
    throw createError({ statusCode: 404, statusMessage: '找不到這個場次' })
  }

  return decorateEvent(row.event, row.venue, await getFilledForEvent(id))
})
