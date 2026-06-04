import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import * as schema from './schema'

// 連線字串由 DATABASE_URL 提供（容器 / k8s 由 Secret 注入）；
// 本機預設指向 docker-compose 起的 Postgres。
const connectionString =
  process.env.DATABASE_URL ??
  'postgres://postgres:postgres@localhost:5432/allstar'

// 匯出底層 client，讓一次性腳本（seed）能在結束時關閉連線
export const client = postgres(connectionString)

export const db = drizzle(client, { schema })
export { schema }
