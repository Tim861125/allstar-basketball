import { eq } from 'drizzle-orm'
import { db } from '~~/server/db'
import { events, venues } from '~~/server/db/schema'
import { decorateEvent, getFilledForEvent } from '~~/server/utils/events'

export default defineEventHandler((event) => {
  const id = Number(getRouterParam(event, 'id'))
  if (!Number.isInteger(id)) {
    throw createError({ statusCode: 400, statusMessage: '場次編號錯誤' })
  }

  const row = db
    .select({ event: events, venue: venues })
    .from(events)
    .leftJoin(venues, eq(events.venueId, venues.id))
    .where(eq(events.id, id))
    .get()

  if (!row) {
    throw createError({ statusCode: 404, statusMessage: '找不到這個場次' })
  }

  return decorateEvent(row.event, row.venue, getFilledForEvent(id))
})
