import { resolve } from 'node:path'
import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import * as schema from './schema'

// 以專案根目錄解析，確保 drizzle-kit push / seed / Nitro runtime 都指向同一個檔案
const dbPath =
  process.env.DATABASE_PATH ?? resolve(process.cwd(), 'server/db/sqlite.db')

const sqlite = new Database(dbPath)
sqlite.pragma('journal_mode = WAL')
sqlite.pragma('foreign_keys = ON')

export const db = drizzle(sqlite, { schema })
export { schema }
