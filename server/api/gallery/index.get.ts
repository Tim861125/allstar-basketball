import { desc } from 'drizzle-orm'
import { db } from '~~/server/db'
import { gallery } from '~~/server/db/schema'

export default defineEventHandler(() => {
  return db.select().from(gallery).orderBy(desc(gallery.takenAt)).all()
})
