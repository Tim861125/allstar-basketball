import { desc } from 'drizzle-orm'
import { useDb } from '~~/server/db'
import { gallery } from '~~/server/db/schema'

export default defineEventHandler(async () => {
  const db = useDb()
  return await db.select().from(gallery).orderBy(desc(gallery.takenAt))
})
