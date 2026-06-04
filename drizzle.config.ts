import { defineConfig } from 'drizzle-kit'

export default defineConfig({
  dialect: 'postgresql',
  schema: './server/db/schema.ts',
  out: './server/db/migrations',
  dbCredentials: {
    // 與 runtime（server/db/index.ts）共用同一個 env
    url:
      process.env.DATABASE_URL ??
      'postgres://postgres:postgres@localhost:5432/allstar',
  },
})
