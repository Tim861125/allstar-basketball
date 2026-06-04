import { db } from '~~/server/db'
import { venues } from '~~/server/db/schema'

export default defineEventHandler(async () => {
  return await db.select().from(venues)
})
