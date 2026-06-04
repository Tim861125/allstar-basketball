import { defineConfig } from 'drizzle-kit'

// 本地預設推到 file: 本機 SQLite；設定 NUXT_TURSO_URL（libsql://...）+ NUXT_TURSO_TOKEN
// 時則推到 Turso 雲端資料庫。
const url = process.env.NUXT_TURSO_URL ?? 'file:./server/db/local.db'
const authToken = process.env.NUXT_TURSO_TOKEN

export default defineConfig({
  dialect: 'turso',
  schema: './server/db/schema.ts',
  out: './server/db/migrations',
  dbCredentials: { url, authToken },
})
