import { asc } from 'drizzle-orm'
import { useDb } from '~~/server/db'
import { faqs } from '~~/server/db/schema'

export default defineEventHandler(async () => {
  const db = useDb()
  return await db.select().from(faqs).orderBy(asc(faqs.sortOrder))
})
