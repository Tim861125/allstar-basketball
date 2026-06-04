import { sql } from 'drizzle-orm'
import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'

/** 場地 */
export const venues = sqliteTable('venues', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  address: text('address').notNull(),
  district: text('district').notNull(),
  transport: text('transport').notNull(),
  /** Google Maps embed 的 src（免金鑰 output=embed） */
  mapEmbed: text('map_embed').notNull(),
  /** 設施，以逗號分隔字串儲存 */
  facilities: text('facilities').notNull(),
  photo: text('photo').notNull(),
})

/** 場次 */
export const events = sqliteTable('events', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  /** 日期 YYYY-MM-DD */
  date: text('date').notNull(),
  startTime: text('start_time').notNull(),
  endTime: text('end_time').notNull(),
  venueId: integer('venue_id')
    .notNull()
    .references(() => venues.id),
  capacity: integer('capacity').notNull(),
  /** 程度：新手友善 / 一般 / 進階 */
  level: text('level').notNull(),
  /** 場地費（每人，新台幣） */
  fee: integer('fee').notNull(),
  /** open | closed（closed = 已結束） */
  status: text('status').notNull().default('open'),
  notes: text('notes').notNull().default(''),
})

/** 報名 */
export const registrations = sqliteTable('registrations', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  eventId: integer('event_id')
    .notNull()
    .references(() => events.id),
  name: text('name').notNull(),
  phone: text('phone').notNull(),
  email: text('email').notNull().default(''),
  /** 報名人數（含本人） */
  partySize: integer('party_size').notNull().default(1),
  level: text('level').notNull().default('一般'),
  note: text('note').notNull().default(''),
  createdAt: text('created_at')
    .notNull()
    .default(sql`(CURRENT_TIMESTAMP)`),
})

/** 相片花絮 */
export const gallery = sqliteTable('gallery', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  url: text('url').notNull(),
  caption: text('caption').notNull().default(''),
  takenAt: text('taken_at').notNull(),
})

/** 常見問答 */
export const faqs = sqliteTable('faqs', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  question: text('question').notNull(),
  answer: text('answer').notNull(),
  sortOrder: integer('sort_order').notNull().default(0),
})

/** 每月出席人次（首頁圖表用） */
export const monthlyStats = sqliteTable('monthly_stats', {
  /** YYYY-MM */
  month: text('month').primaryKey(),
  attendance: integer('attendance').notNull(),
})

export type Venue = typeof venues.$inferSelect
export type EventRow = typeof events.$inferSelect
export type Registration = typeof registrations.$inferSelect
export type GalleryPhoto = typeof gallery.$inferSelect
export type Faq = typeof faqs.$inferSelect
export type MonthlyStat = typeof monthlyStats.$inferSelect
