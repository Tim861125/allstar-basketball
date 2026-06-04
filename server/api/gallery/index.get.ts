import { desc } from 'drizzle-orm'
import { db } from '~~/server/db'
import { gallery } from '~~/server/db/schema'

export default defineEventHandler(async () => {
  return await db.select().from(gallery).orderBy(desc(gallery.takenAt))
})
