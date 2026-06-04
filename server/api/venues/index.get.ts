import { db } from '~~/server/db'
import { venues } from '~~/server/db/schema'

export default defineEventHandler(() => {
  return db.select().from(venues).all()
})
