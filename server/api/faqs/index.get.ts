import { asc } from 'drizzle-orm'
import { db } from '~~/server/db'
import { faqs } from '~~/server/db/schema'

export default defineEventHandler(() => {
  return db.select().from(faqs).orderBy(asc(faqs.sortOrder)).all()
})
