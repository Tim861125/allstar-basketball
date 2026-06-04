import { createClient } from '@libsql/client'
import { drizzle } from 'drizzle-orm/libsql'
import * as schema from './schema'

type DrizzleDb = ReturnType<typeof drizzle<typeof schema>>

const LOCAL_FALLBACK = 'file:server/db/local.db'

/** 直接用 url / authToken 建立 drizzle client（給 seed 等非 Nitro 環境用） */
export function createDb(url: string, authToken?: string): DrizzleDb {
  return drizzle(createClient({ url, authToken }), { schema })
}

let _db: DrizzleDb | undefined

/**
 * 懶載入的資料庫 client（Nitro 環境用）。
 * - 本地開發：預設使用 file: 本機 SQLite 檔（無需任何環境變數）
 * - 正式部署（Cloudflare）：讀取 runtimeConfig（NUXT_TURSO_URL / NUXT_TURSO_TOKEN）
 *
 * 採用懶載入是因為 Cloudflare Workers 的環境變數只有在 request 期間才可取得，
 * 不能在模組載入時就讀取。
 */
export function useDb(): DrizzleDb {
  if (_db) return _db

  const config = useRuntimeConfig()
  const url = config.tursoUrl || process.env.NUXT_TURSO_URL || LOCAL_FALLBACK
  const authToken = config.tursoToken || process.env.NUXT_TURSO_TOKEN

  _db = createDb(url, authToken)
  return _db
}

export { schema }
