# 🏮 大慶夜市美食探索系統

> 一套以台中大慶夜市為主題的美食探索與管理平台，提供使用者瀏覽攤位、撰寫評論、收藏喜愛攤位、線上抽號排隊、互動地圖導航，商家可自助管理攤位與商品，管理員可審核商家與發布公告。
>
> 技術：**Next.js 16（App Router）**、React 19、TypeScript、Prisma 7、Neon Postgres，部署於 Vercel。
>
> 🔗 線上網址：<https://daqing-nightmarket.vercel.app>

---

## 📋 目錄

- [一、安裝與本機開發](#一安裝與本機開發)
- [二、部署到 Vercel](#二部署到-vercel)
- [三、預設帳號](#三預設帳號)
- [四、使用者操作流程](#四使用者操作流程)
- [五、商家操作流程](#五商家操作流程)
- [六、管理員操作流程](#六管理員操作流程)
- [七、常見問題](#七常見問題)
- [八、系統架構](#八系統架構)

---

## 一、安裝與本機開發

### 1️⃣ 環境需求

| 項目 | 要求 |
|------|------|
| Node.js | 20 以上（建議 22） |
| 資料庫 | [Neon](https://neon.tech)（免費方案即可） Postgres |
| 套件管理 | npm |

### 2️⃣ 安裝套件

```bash
npm install
```

### 3️⃣ 建立 Neon 資料庫

1. 到 [neon.tech](https://neon.tech) 註冊並建立一個新專案（Project）
2. 在專案的 **Dashboard → Connect** 頁面，複製兩組連線字串：
   - **Pooled connection**（給應用程式在執行期使用）
   - **Direct connection**（給資料庫遷移 / migration 使用）

### 4️⃣ 設定環境變數

複製範例檔並填入你自己的值：

```bash
cp .env.local.example .env.local
```

`.env.local` 內容：

```bash
DATABASE_URL="<Neon 的 Pooled connection 字串>"
DIRECT_URL="<Neon 的 Direct connection 字串>"
SESSION_SECRET="<任意一組長亂數字串，例如 openssl rand -base64 32 產生>"
```

⚠️ `.env.local` 已加入 `.gitignore`，不會被提交到版本控制，請放心填入真實密碼。

### 5️⃣ 建立資料表 + 匯入範例資料

```bash
npm run db:migrate   # 依 prisma/migrations 建立資料表
npm run db:seed      # 匯入範例資料（含下方的預設帳號）
```

### 6️⃣ 啟動開發伺服器

```bash
npm run dev
```

瀏覽器打開 [http://localhost:3000](http://localhost:3000)，看到首頁顯示公告、類別、人氣攤位卡片，就代表安裝成功！🎉

---

## 二、部署到 Vercel

1. 把專案推到 GitHub（或 GitLab / Bitbucket）
2. 到 [vercel.com](https://vercel.com) 用「Import Project」匯入這個 repository
3. 在 Vercel 專案的 **Settings → Environment Variables** 加入跟 `.env.local` 一樣的三個變數：
   - `DATABASE_URL`
   - `DIRECT_URL`
   - `SESSION_SECRET`
4. 部署前先在**本機**對 Neon 資料庫執行一次遷移與種子資料（`npm run db:migrate && npm run db:seed`），Vercel 本身不會自動執行這兩個指令
5. 點選 **Deploy**，Vercel 會自動執行 `npm install`（含 `postinstall` 產生 Prisma Client）與 `npm run build`
6. 部署完成後，Vercel 給的網址就是正式站台，資料庫是你自己的 Neon 專案，跟本機開發共用同一份資料

之後每次 `git push` 到主分支，Vercel 都會自動重新部署。若之後修改了 `prisma/schema.prisma`，記得在本機執行 `npx prisma migrate dev` 產生新的遷移檔、提交後，並在正式資料庫跑一次 `npm run db:migrate`。

---

## 三、預設帳號

以下帳號由 `npm run db:seed` 匯入（密碼在資料庫中已改為 bcrypt 雜湊儲存，登入時仍用下列明碼即可）：

| 角色 | 登入網址 | 帳號 | 密碼 |
|------|---------|------|------|
| 一般使用者 | `/login` | `user@test.com` | `user123` |
| 一般使用者 | `/login` | `wang@test.com` | `user123` |
| 一般使用者 | `/login` | `test1@test.com` | `test123` |
| 商家（已通過） | `/login?role=vendor` | `vendor1@test.com` | `vendor123` |
| 商家（已通過） | `/login?role=vendor` | `vendor2@test.com` | `vendor123` |
| 商家（待審核） | `/login?role=vendor` | `vendor4@test.com` | `vendor123` |
| 商家（已拒絕） | `/login?role=vendor` | `vendor8@test.com` | `vendor123` |
| 管理員 | `/login?role=admin` | `admin` | `admin123` |

---

## 四、使用者操作流程

> 一般使用者可以瀏覽攤位、撰寫評論、收藏喜愛的攤位、線上抽號排隊。

### 🔹 註冊新帳號

1. 進入首頁，右上角導覽列點「**登入**」
2. 在登入頁點「**立刻註冊**」，或直接前往 `/register`
3. 填寫資料：
   - **使用者名稱**（最多 20 字）
   - **電子郵件**（必須包含 `@`，且不可重複）
   - **密碼**（至少 6 個字元）
   - **確認密碼**（要跟密碼一致）
4. 點「**註冊**」按鈕
5. 註冊成功會自動登入並導向首頁

### 🔹 登入

1. 點右上角「**登入**」（`/login`）
2. 上方分頁可切換「使用者 / 商家 / 管理員」三種身份
3. 輸入電子郵件與密碼，點「**登入**」

### 🔹 瀏覽攤位

#### 從首頁瀏覽
- 首頁會顯示「人氣攤位」（依評論數排序的前 6 個攤位）
- 點任一攤位卡片即可進入詳情頁

#### 從攤位列表瀏覽
1. 點上方導覽列「**攤位列表**」（`/stalls`）
2. 列表頁可以：
   - 用上方搜尋框輸入**關鍵字**搜尋（攤位名稱或描述）
   - 點下方類別標籤（**炸物 / 飲料 / 小吃 / 甜點 / 燒烤 / 湯品 / 滷味 / 海鮮 / 素食 / 異國料理**）篩選
   - 點「**全部**」標籤可以清除篩選

### 🔹 查看攤位詳情

點任一攤位後，會看到：
- 攤位封面圖、名稱、類別、營業時間、平均星等
- 攤位在夜市地圖上的**位置示意圖**（若有設定）
- **招牌商品**清單（含價格）
- **評論區**（其他用戶的評分、文字評論、商家回覆）

### 🔹 互動地圖

1. 點導覽列「**🗺️ 夜市地圖**」（`/map`）
2. 可拖曳、滾輪縮放，點任一攤位可放大聚焦並彈出資訊卡
3. 上方「我在 / 想去」輸入框（例如 `A-32`、`B-25`）可規劃導航路線，也可以直接從攤位彈出卡設定起點/終點

### 🔹 收藏攤位

1. 進入想收藏的攤位詳情頁
2. 在攤位資訊區塊下方，點「**❤️ 加入收藏**」按鈕
3. 收藏成功後按鈕會變成「**💔 取消收藏**」，再點一下即可取消

### 🔹 查看我的收藏

登入後，右上角導覽列會出現「**我的收藏**」（`/favorites`），會看到所有收藏的攤位卡片。

### 🔹 線上抽號排隊

1. 進入攤位詳情頁，點「**🎫 線上抽號排隊**」
2. 系統會發給你一個號碼牌（同一攤位不可重複排隊）
3. 到「**我的排隊**」（`/queue`）可即時看到目前叫到幾號、前面還有幾組，頁面每 6 秒自動更新
4. 未輪到之前可以「取消排隊」

### 🔹 撰寫評論

1. **必須先登入**，未登入會顯示「登入後即可發表評論」
2. 進入想評論的攤位詳情頁，拉到評論區
3. 選擇**星等評分**（1～5 顆星）與**評論內容**（最多 200 字，可空白）
4. 點「**送出評論**」，評論會立即出現在評論區頂端

### 🔹 登出

點右上角「**登出**」即可。

---

## 五、商家操作流程

> 商家需先**申請帳號 → 等待管理員審核 → 審核通過後才能登入後台**管理攤位與商品。

### 🔹 申請商家帳號

1. 前往 `/vendor/register`（或從 `/login?role=vendor` 頁面點「申請商家帳號」）
2. 填寫**商家名稱**（最多 20 字）、**電子郵件**（不可重複）、**聯絡電話**（選填）、**密碼**（至少 6 字元）、**確認密碼**
3. 點「**申請**」，會顯示「請等待管理員審核」訊息
4. ⚠️ **此時還無法登入**，必須等管理員到後台核准

### 🔹 商家登入

1. 前往 `/login?role=vendor`，輸入電子郵件與密碼
2. **若狀態為「審核中」或「已拒絕」**：會顯示尚未通過審核的訊息
3. **若狀態為「已通過」**：會直接進入商家儀表板（`/vendor/dashboard`）

### 🔹 商家儀表板

登入後看到的首頁，左側為功能選單，右側顯示**攤位數**、**商品數**、**評論數**、**待回覆評論數**與快速操作按鈕。

### 🔹 攤位管理（`/vendor/stalls`）

- **新增攤位**：填寫攤位名稱（必填，≤30 字）、類別（必選）、描述（≤200 字）、營業時間、攤位圖片 URL、狀態（上架中／下架）
- **編輯攤位**：在列表點「編輯」
- **預覽攤位**：在新分頁開啟前台詳情頁
- **刪除攤位**：⚠️ 會連帶刪除該攤位的所有商品、評論、收藏、排隊紀錄

### 🔹 商品管理（`/vendor/products`）

- 可依攤位篩選商品
- **新增/編輯商品**：所屬攤位、商品名稱、價格（新台幣整數）、商品描述、商品圖片 URL
- **刪除商品**

### 🔹 評論回覆（`/vendor/comments`）

- 可篩選：全部 / 未回覆 / 已回覆
- 輸入回覆內容（最多 300 字）送出，會立即顯示在前台攤位詳情頁的該則評論下方
- 也可以清除已送出的回覆

### 🔹 叫號管理（`/vendor/queue`）

- 依攤位切換，顯示目前叫到的號碼
- 點「**叫下一號**」讓等待中最小號碼的客人變成「已叫號」
- 客人取餐完成後點「**完成取餐**」結束這張號碼牌

### 🔹 商家登出

左側選單最下方點「**🚪 登出**」。

---

## 六、管理員操作流程

> 管理員負責整個系統的**商家審核、公告發布、使用者管理**。

### 🔹 管理員登入

前往 `/login?role=admin`，輸入**管理員帳號** `admin` 與**密碼** `admin123`。

### 🔹 管理員總覽（`/admin`）

登入後看到統計儀表板，顯示 7 個關鍵指標：使用者數、商家數、待審核商家、攤位總數、商品數、評論數、公告數。

### 🔹 公告管理（`/admin/announcements`）

- **新增公告**：標題（必填，≤50 字）、內容（必填，≤500 字）
- **編輯 / 刪除公告**

### 🔹 商家審核（`/admin/vendors`，核心功能）

> 新申請的商家預設狀態為「**待審核**」，必須由管理員核准才能使用後台。

- 可篩選：全部 / 待審核 / 已通過 / 已拒絕（待審核商家會排在最上方）
- **通過** / **拒絕**：可隨時切換商家狀態，「已通過」的商家也可以再被「拒絕」（暫停其登入權限）
- **刪除商家**：⚠️ 會連帶刪除該商家所有攤位、商品、相關評論與收藏紀錄，**無法復原**

### 🔹 使用者管理（`/admin/users`）

- 列表顯示所有註冊使用者（ID、名稱、Email、角色、評論數、收藏數），可用名稱或 Email 搜尋
- **刪除使用者**：⚠️ 會連帶刪除該使用者所有評論與收藏

### 🔹 管理員登出

左側選單最下方點「**🚪 登出**」。

---

## 七、常見問題

### Q1：`npm run dev` 顯示「SESSION_SECRET is not set」

`.env.local` 裡沒有設定 `SESSION_SECRET`。隨便產生一組長亂數字串填進去即可，例如：

```bash
openssl rand -base64 32
```

### Q2：連線資料庫失敗 / Prisma 報錯連不到 Neon

- 確認 `.env.local` 的 `DATABASE_URL` 是從 Neon Dashboard 複製的完整連線字串（含 `?sslmode=require`）
- 確認 Neon 專案沒有被暫停（免費方案閒置一段時間會自動 sleep，第一次連線會喚醒它，稍等幾秒再試一次）

### Q3：執行 `npm run db:migrate` 說找不到資料表 / migration 失敗

先確認 `DIRECT_URL`（Neon 的 Direct connection）有正確填寫，schema migration 需要走非 pooled 連線。

### Q4：登入時顯示「電子郵件或密碼錯誤」

- 確認密碼是否正確（見上方[預設帳號](#三預設帳號)）
- 若是自己註冊的帳號，密碼區分大小寫

### Q5：商家登入顯示「尚未通過審核」

這是正常的，商家狀態為 `pending` 或 `rejected` 都無法登入後台。可用 `vendor1@test.com`（已通過）測試，或用管理員帳號到 `/admin/vendors` 把該商家設為「通過」。

### Q6：圖片無法顯示

攤位與商品的圖片是用 URL 連結，確保填的網址是 `https://` 開頭且公開可訪問，建議使用 [Unsplash](https://unsplash.com/) 或 [Pexels](https://pexels.com/) 的圖片網址。

### Q7：想清空資料重新匯入範例資料

到 Neon Dashboard 的 SQL Editor 執行 `DROP SCHEMA public CASCADE; CREATE SCHEMA public;`，然後重新執行 `npm run db:migrate && npm run db:seed`。

---

## 八、系統架構

```
daqing-nightmarket/
├── prisma/
│   ├── schema.prisma          # 資料表結構定義（Postgres）
│   ├── migrations/            # 資料庫遷移紀錄
│   ├── seed.ts                # 匯入範例資料（含密碼雜湊）
│   └── seed-data.json         # 範例資料
├── lib/
│   ├── db.ts                  # Prisma Client（透過 Neon adapter 連線）
│   ├── session.ts             # 簽章 cookie session（user/vendor/admin 三組獨立）
│   ├── auth.ts                # 目前登入者查詢 + 權限守門（require*）
│   ├── password.ts            # bcrypt 密碼雜湊
│   ├── stalls.ts              # 攤位 + 評分統計共用查詢
│   ├── constants.ts           # 類別清單等共用常數
│   └── actions/               # Server Actions（登入、收藏、評論、排隊、商家/管理員後台的所有寫入操作）
├── app/
│   ├── layout.tsx, globals.css, map.css   # 共用版型與樣式
│   ├── page.tsx                            # 首頁
│   ├── stalls/                             # 攤位列表 / 詳情
│   ├── map/                                # 互動地圖（map.js / navigation.js）
│   ├── login/, register/, favorites/, queue/
│   ├── vendor/                             # 商家後台（(dashboard) 路由群組統一做權限檢查）
│   ├── admin/                              # 管理員後台
│   └── api/queue-status/                   # 排隊狀態輪詢用的 API route
└── public/
    ├── map.js, navigation.js               # 地圖互動與導航演算法（原生 JS）
```

### 主要技術決策

- **資料庫存取**：Prisma ORM + `@prisma/adapter-neon`（透過 Neon 的 serverless driver 連線，適合 Vercel 的 serverless function 執行環境）
- **登入機制**：三組獨立的簽章 cookie（`user_session` / `vendor_session` / `admin_session`），同一個瀏覽器可同時登入三種身份
- **密碼**：以 `bcrypt` 雜湊儲存
- **寫入操作**：統一使用 Next.js **Server Actions**（`lib/actions/`），表單直接綁定 action function（Server Actions 內建 Origin 檢查）
- **地圖 / 排隊叫號輪詢**：地圖的縮放、拖曳、路徑導航是獨立的 vanilla JS（`map.js` / `navigation.js`），用 `next/script` 載入；排隊狀態由前端每 6 秒 `fetch` 一次 `/api/queue-status`
