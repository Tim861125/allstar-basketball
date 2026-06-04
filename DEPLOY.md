# 部署到 Cloudflare Pages（含 Turso 資料庫）

本專案為 Nuxt 4 全端應用，使用 **Cloudflare Pages**（跑 Nitro `_worker.js`）+ **Turso（libSQL）** 雲端資料庫。線上報名功能完整保留。

> 本地開發完全不需要 Turso：未設定環境變數時會自動使用 `file:server/db/local.db` 本機檔案。

---

## 一、建立 Turso 資料庫

1. 安裝 Turso CLI 並登入：
   ```bash
   curl -sSfL https://get.tur.so/install.sh | bash
   turso auth login
   ```
2. 建立資料庫並取得連線資訊：
   ```bash
   turso db create allstar-basketball
   turso db show allstar-basketball --url        # 取得 libsql://... URL
   turso db tokens create allstar-basketball     # 取得 auth token
   ```

## 二、建立資料表並灌入資料

在本機用環境變數指向 Turso，跑一次 push + seed：

```bash
export NUXT_TURSO_URL="libsql://<你的-db>.turso.io"
export NUXT_TURSO_TOKEN="<你的-token>"

bun run db:push    # 依 schema 建立資料表
bun run db:seed    # 灌入示範資料（場次、場地、FAQ…）
```

> 之後若只想改本機資料，把這兩個變數 `unset` 即可改回操作本機 `local.db`。

## 三、部署到 Cloudflare Pages

### 方法 A：用 Git 連動（推薦）

1. 把 repo 推上 GitHub。
2. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → 連結此 Git repo。
3. 建置設定：
   - **Build command**：`npm run build`（或 `bun run build`）
   - **Build output directory**：`dist`
4. **Settings → Environment variables** 新增（Production 與 Preview 都要）：
   - `NUXT_TURSO_URL` = `libsql://<你的-db>.turso.io`
   - `NUXT_TURSO_TOKEN` = `<你的-token>`
5. 確認 **Settings → Functions → Compatibility flags** 含 `nodejs_compat`
   （本專案的 `wrangler.toml` 已設定，連動部署時通常會自動帶入）。
6. 儲存後觸發部署即可。

### 方法 B：用 Wrangler CLI 直接部署

```bash
# 設定機密（只需一次）
bunx wrangler pages secret put NUXT_TURSO_URL
bunx wrangler pages secret put NUXT_TURSO_TOKEN

# 建置 + 部署
bun run cf:deploy
```

---

## 常見問題

- **報名功能在哪裡跑？** 在 Cloudflare 的 `_worker.js`（Nitro），透過 Turso 讀寫資料，含名額檢查。
- **為什麼需要 `nodejs_compat`？** libSQL client 在 Workers 上需要 Node.js 相容層。
- **本機預覽 Workers 版本？** `bun run build && bun run cf:preview`（用 `wrangler pages dev dist`）。
- **圖片是灰色的？** 相片牆用 `picsum.photos` 佔位圖，正式網路環境會正常顯示。
