# 部署到 GitHub Pages（靜態站 + Google Sheet 報名）

這個專案是 Nuxt 4，但 GitHub Pages 只能放純靜態檔案。因此：

- **顯示資料**（場次 / 場地 / FAQ / 相簿 / 統計）→ 用 `nuxt generate` 在建置時讀 SQLite，把資料烤進靜態頁。要更新內容就改 `server/db/seed.ts` 後重新部署。
- **報名功能**（寫入）→ 改送到 **Google Apps Script Web App**，由它寫進 **Google Sheet**。不需要金鑰、不需要 GCP、不會外洩機密。

```
Nuxt (nuxt generate) ──讀 SQLite，烤進靜態頁──▶ GitHub Pages（純靜態）
                                                      │ 報名表單 POST
                                                      ▼
                                          Apps Script Web App ──▶ Google Sheet（報名名單）
```

---

## Part A — 建立 Google Sheet + Apps Script（在瀏覽器操作，一次性）

1. 到 <https://sheets.google.com> 新建一個試算表，命名例如「全明星報名」。
2. 上方選單 **擴充功能 → Apps Script**，開啟程式編輯器。
3. 把預設的 `Code.gs` 全部內容刪掉，貼上下面這段：

   ```javascript
   const SHEET_NAME = 'registrations'

   function doPost(e) {
     try {
       const data = JSON.parse(e.postData.contents)
       const ss = SpreadsheetApp.getActiveSpreadsheet()
       let sheet = ss.getSheetByName(SHEET_NAME)
       if (!sheet) sheet = ss.insertSheet(SHEET_NAME)
       if (sheet.getLastRow() === 0) {
         sheet.appendRow([
           '報名時間', '場次ID', '場次名稱', '姓名',
           '手機', 'Email', '人數', '自評程度', '備註',
         ])
       }
       sheet.appendRow([
         new Date(),
         data.eventId,
         data.eventTitle || '',
         data.name,
         "'" + (data.phone || ''), // 前綴 ' 讓 09 開頭的手機號保留前導 0
         data.email || '',
         data.partySize,
         data.level,
         data.note || '',
       ])
       return json({ ok: true })
     } catch (err) {
       return json({ ok: false, error: String(err) })
     }
   }

   function doGet() {
     return json({ ok: true, msg: 'AllStar registration endpoint' })
   }

   function json(obj) {
     return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
       ContentService.MimeType.JSON,
     )
   }
   ```

4. 按 **儲存**（磁碟圖示）。
5. 右上角 **部署 → 新增部署作業**：
   - 類型選 **網頁應用程式（Web app）**。
   - 「執行身分」選 **我（你的帳號）**。
   - 「具有存取權的使用者」選 **任何人（Anyone）**。← 一定要選這個，表單才送得進來。
   - 按 **部署**，第一次會要求授權，照流程允許即可。
6. 複製產生的 **網頁應用程式網址**，長得像：
   `https://script.google.com/macros/s/XXXXXXXX/exec`
   這就是下面要用的「報名端點」。

> 之後修改 `Code.gs`，記得用 **部署 → 管理部署作業 → 編輯（鉛筆）→ 版本選「新版本」** 重新部署，網址才會更新。

---

## Part B — 設定 GitHub repo

### 1. 開啟 Pages（用 GitHub Actions 部署）

repo 的 **Settings → Pages → Build and deployment → Source** 選 **GitHub Actions**。

### 2. 設定變數與密鑰

到 **Settings → Secrets and variables → Actions**：

- 分頁 **Variables** → New repository variable：
  - 名稱 `NUXT_APP_BASE_URL`
  - 值：
    - 一般 repo（網址是 `你的帳號.github.io/allstar-basketball`）→ 填 `/allstar-basketball/`（**前後都要斜線**）
    - User/Org Pages（`你的帳號.github.io`）或自訂域名 → 填 `/`
- 分頁 **Secrets** → New repository secret：
  - 名稱 `REGISTRATION_ENDPOINT`
  - 值：Part A 第 6 步複製的 Apps Script 網址

### 3. 觸發部署

把程式碼 push 到 `main`（或在 **Actions** 分頁手動跑 `Deploy to GitHub Pages`）。
workflow 會自動：重建資料庫 → `nuxt generate` → 部署到 Pages。
完成後網址在 **Actions** 的 deploy 步驟，或 **Settings → Pages** 可看到。

---

## 更新網站內容

場次、場地、FAQ、相簿等顯示資料都來自 `server/db/seed.ts`。
改完 seed 後 push 到 `main`，CI 會重新建置並部署，靜態頁就更新了。

本機預覽靜態輸出：

```bash
npm run db:push && npm run db:seed   # 重建資料
npm run generate                     # 產生靜態站到 .output/public
npx serve .output/public             # 本機開來看
```

---

## 已知限制（靜態站的本質）

- **名額 / 額滿狀態是「建置當下的快照」**，不是即時的。報名進來不會自動讓網頁上的剩餘名額減少；要更新顯示就重新部署。
- 報名的「即時防超賣」無法在前端做。若要嚴格控管名額，可在 Apps Script 內讀回試算表行數判斷後拒絕；但這超出目前範圍。
- 報名資料的真實來源是 **Google Sheet**（不是 repo 裡的 SQLite）。SQLite 只在建置時提供顯示資料。

## CORS 疑難排解

報名用 `Content-Type: text/plain` 送出，避免觸發 Apps Script 不支援的 preflight。
若瀏覽器仍出現 CORS 錯誤而讀不到回應，可把 `app/components/RegistrationForm.vue` 的
`fetch` 改為 `mode: 'no-cors'` 並略過讀取回應（改成樂觀顯示成功）。資料仍會正常寫入試算表。
