# syntax=docker/dockerfile:1

# ──────────────────────────────────────────────────────────────
# Stage 1: build
#   用 bun 安裝依賴（尊重 bun.lock），nuxt build 跑在 Node 上。
#   改用 Postgres（postgres.js，純 JS）後不再有原生模組，毋需編譯工具鏈。
# ──────────────────────────────────────────────────────────────
FROM node:22-slim AS build

RUN npm install -g bun

WORKDIR /app

# 先複製全部原始碼：postinstall 會跑 `nuxt prepare`，需要 nuxt.config.ts 與來源檔
COPY . .

RUN bun install --frozen-lockfile

# 用 Node 直接跑 nuxt build（不經 bun runtime），產出 .output/
RUN node node_modules/nuxt/bin/nuxt.mjs build

# ──────────────────────────────────────────────────────────────
# Stage 2: migrator
#   帶 node_modules + 來源檔，供 k8s 套用 schema 與 seed。
#   預設只跑 schema 同步（drizzle-kit push，冪等）；seed 由 k8s Job 覆寫 CMD 執行。
# ──────────────────────────────────────────────────────────────
FROM node:22-slim AS migrator

WORKDIR /app

COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/server ./server
COPY --from=build /app/shared ./shared
COPY --from=build /app/drizzle.config.ts ./drizzle.config.ts
COPY --from=build /app/package.json ./package.json

# DATABASE_URL 由執行環境（compose / k8s Secret）注入
CMD ["node_modules/.bin/drizzle-kit", "push"]

# ──────────────────────────────────────────────────────────────
# Stage 3: runtime（精簡 app image）
#   .output 已由 Nitro 把 postgres.js 等相依打包進去，可獨立執行。
# ──────────────────────────────────────────────────────────────
FROM node:22-slim AS runtime

ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=3000

WORKDIR /app

COPY --from=build /app/.output ./.output

# 以非 root（image 內建的 node user）執行
USER node

EXPOSE 3000

CMD ["node", ".output/server/index.mjs"]
