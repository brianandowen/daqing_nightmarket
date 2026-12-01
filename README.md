# 🏮 大慶夜市美食探索系統

> 一套以台中大慶夜市為主題的美食探索與管理平台，提供使用者瀏覽攤位、撰寫評論、收藏喜愛攤位、線上抽號排隊、互動地圖導航，商家可自助管理攤位與商品，管理員可審核商家與發布公告。
>
> 本專案原為 **PHP 8 + MySQL（XAMPP）** 版本，已全面改寫為 **Next.js（App Router）+ Prisma + Neon Postgres**，可直接部署到 **Vercel**。功能與畫面與原版一致，資料庫換成 Neon 提供的雲端 Postgres。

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
daqing-nightmarket-php/
├── prisma/
│   ├── schema.prisma          # 資料表結構定義（Postgres）
│   ├── migrations/            # 資料庫遷移紀錄
│   ├── seed.ts                # 匯入範例資料（含密碼雜湊）
│   └── seed-data.json         # 從舊版 MySQL dump 轉換出的範例資料
├── lib/
│   ├── db.ts                  # Prisma Client（透過 Neon adapter 連線）
│   ├── session.ts             # 簽章 cookie session（user/vendor/admin 三組獨立）
│   ├── auth.ts                # 目前登入者查詢 + 權限守門（require*）
│   ├── password.ts            # bcrypt 密碼雜湊
│   ├── stalls.ts              # 攤位 + 評分統計共用查詢
│   ├── constants.ts           # 類別清單等共用常數
│   └── actions/               # Server Actions（登入、收藏、評論、排隊、商家/管理員後台的所有寫入操作）
├── app/
│   ├── layout.tsx, globals.css, map.css   # 共用版型與樣式（沿用原本的 CSS）
│   ├── page.tsx                            # 首頁
│   ├── stalls/                             # 攤位列表 / 詳情
│   ├── map/                                # 互動地圖（沿用原本的 map.js / navigation.js）
│   ├── login/, register/, favorites/, queue/
│   ├── vendor/                             # 商家後台（(dashboard) 路由群組統一做權限檢查）
│   ├── admin/                              # 管理員後台
│   └── api/queue-status/                   # 排隊狀態輪詢用的 API route
└── public/
    ├── map.js, navigation.js               # 地圖互動與導航演算法（原生 JS，原封不動搬過來）
```

### 主要技術決策

- **資料庫存取**：Prisma ORM + `@prisma/adapter-neon`（透過 Neon 的 serverless driver 連線，適合 Vercel 的 serverless function 執行環境）
- **登入機制**：不用 PHP session，改成三組獨立的簽章 cookie（`user_session` / `vendor_session` / `admin_session`），對應原本 `$_SESSION['user_id']` / `['vendor_id']` / `['admin_id']` 可同時存在的設計
- **密碼**：原版是明碼比對（方便課堂測試），這裡改用 `bcrypt` 雜湊儲存 —— 因為現在是可以部署到公開網路的正式站台，不再是本機 XAMPP demo
- **寫入操作**：原本每個功能各自一支 `xxx.php` 處理 POST，這裡統一改用 Next.js **Server Actions**（`lib/actions/`），表單直接綁定 action function，不需要额外的 CSRF token（Server Actions 內建 Origin 檢查）
- **地圖 / 排隊叫號輪詢**：地圖的縮放、拖曳、路徑導航是原本就是一支獨立的 vanilla JS（`map.js` / `navigation.js`），直接原封不動保留，用 `next/script` 在頁面載入後執行；排隊狀態輪詢改成 `/api/queue-status` 這支 Route Handler，前端一樣是每 6 秒 `fetch` 一次

---

> 📌 **以下「答辯問答集」是原本 PHP + MySQL 版本（課堂報告用）留下的文件，內容描述的是改寫前的架構**（原生 PHP、MySQL、明碼密碼、`session_regenerate_id()` 等）。改寫成 Next.js 後這些細節大多已不適用（見上方[系統架構](#八系統架構)），保留在這裡純粹作為此專案演進過程的歷史紀錄。

# 🎓 大慶夜市美食探索系統 - 答辯問答集

> 本文件整理 25 題老師可能會問的問題，依「**架構面 / 程式面 / 資料庫面 / 流程面 / 安全與設計面**」分類。
> 答案以重點為主，必要時提到對應檔案路徑。

---

## 📁 一、系統架構與技術選擇（5 題）

### Q1：你們這個專案的技術棧是什麼？為什麼選這個？

整個系統使用 **HTML + CSS + 原生 PHP 8 + MySQL（XAMPP）** 開發。

選擇原因：
- **PHP + MySQL** 是最經典的 Web 開發組合，部署門檻低，只要有 XAMPP 就能跑
- **不用框架**（Laravel、Symfony）是為了讓程式碼透明，老師檢查時可以直接看到每段邏輯
- **MySQL** 是課程要求的關聯式資料庫，與 PHP 整合佳
- **原生開發**也能展現我們對 SQL、Session、HTTP 等基礎概念的掌握

### Q2：你們的資料夾結構是怎麼設計的？

依照「**功能 / 角色**」分層：

- `config/` — 資料庫連線設定（`db.php`）
- `includes/` — 共用元件（header、footer、auth）
- `assets/` — 靜態資源（CSS）
- `sql/` — 資料庫 schema 與範例資料
- `vendor/` — 商家後台所有頁面
- `admin/` — 管理員後台所有頁面
- 根目錄 — 訪客 / 一般使用者頁面（首頁、攤位、登入等）

這樣分的好處是**權限邊界清楚**：例如 `admin/` 下每個頁面開頭都會 `require_admin()`，沒登入會被擋下。

### Q3：為什麼有三個獨立的登入系統？不能用一個 user 表搞定嗎？

可以用一張表加 role 欄位來做，但我們選擇分開有以下原因：

1. **欄位不一樣** — User 只有 email/name；Vendor 多了 phone、status；Admin 是用帳號（不是 email）登入
2. **Session 互不干擾** — 用 `$_SESSION['user_id']`、`['vendor_id']`、`['admin_id']` 三個 key 分開儲存，理論上可以三身份同時登入
3. **業務邏輯獨立** — 商家有審核狀態、管理員不需要註冊功能，分開管理更清晰

實作位置：`includes/auth.php` 中有 `current_user()`、`current_vendor()`、`current_admin()` 三組函式。

### Q4：你們有用前端框架嗎（React、Vue）？為什麼？

**沒有**。所有頁面都是後端 PHP 直接 render HTML，因為：
- 課程要求是 PHP+MySQL，不需要 SPA（單頁應用）
- 純後端 render 對 SEO 友善
- 簡化部署 — 不用編譯、打包，直接放到 htdocs 就能跑

少數需要互動的功能（如「收藏」按鈕）也是用**表單 POST**，不是 AJAX。

### Q5：為什麼資料庫選 InnoDB 而不是 MyISAM？

`schema.sql` 裡明確指定 `ENGINE=InnoDB`。原因：

- **InnoDB 支援外鍵約束（FOREIGN KEY）** — 我們的 Stall 引用 Vendor、Comment 引用 User 與 Stall，都需要 FK 來保證資料完整性
- **InnoDB 支援交易（Transaction）** — 若未來要做訂單、結帳之類的功能更安全
- **InnoDB 支援 row-level lock** — 多人同時操作時效能較好
- MyISAM 只支援 table-level lock，且不支援外鍵，已經是過時選擇

---

## 🗄️ 二、資料庫設計（6 題）

### Q6：請說明你們的資料表結構

共 **8 張表**：

| 表名 | 用途 |
|------|------|
| `User` | 一般使用者 |
| `Vendor` | 商家 |
| `Stall` | 攤位（屬於某個 Vendor） |
| `Product` | 商品（屬於某個 Stall） |
| `Comment` | 評論（User 對 Stall） |
| `Favorite` | 收藏（User-Stall 多對多中間表） |
| `Announcement` | 公告（獨立，無關聯） |
| `Admin` | 管理員 |

關係：Vendor 1:N Stall 1:N Product；User M:N Stall（透過 Favorite）；Comment 連結 User 與 Stall。

### Q7：Favorite 表為什麼要用「中間表」？不能直接在 User 加一個欄位嗎？

因為 User 跟 Stall 是 **多對多（M:N）關係** —— 一個使用者可收藏多個攤位，一個攤位也可被多人收藏。

關聯式資料庫**處理 M:N 必須用中間表**，不能用陣列或字串塞進 User 欄位（會違反 1NF 正規化原則，且難以查詢）。

我們在 Favorite 表上設了 `UNIQUE(userId, stallId)` 約束，防止同一人重複收藏同一攤位。

### Q8：為什麼 Comment 有 CHECK 約束？

```sql
CONSTRAINT chk_rating CHECK (rating >= 1 AND rating <= 5)
```

這是**資料庫層級**的驗證，確保 rating 一定在 1~5 之間。即使前端表單壞了或有人直接打 API，DB 也會拒絕無效資料。這是「**Defense in Depth**（縱深防禦）」的概念 —— 不只靠前端驗證。

### Q9：刪除一個攤位，相關的商品、評論、收藏會怎樣？

我們在外鍵上設了 `ON DELETE CASCADE`：

```sql
CONSTRAINT fk_product_stall FOREIGN KEY (stallId)
  REFERENCES Stall(stallId) ON DELETE CASCADE
```

當 Stall 被刪除，**MySQL 會自動刪掉**所有關聯的 Product、Comment、Favorite。
這樣可以避免「孤兒資料」（referencing 不存在的父資料）。

優點：方便、自動。
缺點：刪除前提示要寫清楚（我們在 vendor/stalls.php 用 `confirm()` 提醒）。

### Q10：為什麼 Vendor 表有 vendorStatus 欄位？

商家不能一申請就立即使用後台，必須**經過管理員審核**。狀態有三種：
- `pending`（待審核，預設值）
- `active`（已通過，可登入）
- `rejected`（已拒絕）

實作位置：`includes/auth.php` 的 `require_vendor()` 函式中，會檢查 `vendorStatus !== 'active'`，若不是就強制登出並提示「尚未審核」。

### Q11：資料庫怎麼防止 email 重複註冊？

兩層防護：

1. **資料庫層級** — `userEmail` 與 `vendorEmail` 都設了 `UNIQUE` 約束，重複插入會拋例外
2. **應用層級** — `register.php` 在 INSERT 前先 `SELECT 1 FROM User WHERE userEmail = ?`，如果存在就回傳「此 email 已被註冊」的友善錯誤訊息

不能只靠 DB 約束，因為直接拋例外給用戶看很醜。

---

## 💻 三、程式邏輯與流程（6 題）

### Q12：使用者點「收藏」後，後端做了什麼？

對應檔案：`favorite.php`

流程：
1. 接收 POST 的 `stallId`
2. CSRF token 驗證（防止偽造請求）
3. 確認使用者已登入（`require_user()`）
4. 檢查 stall 存在
5. 查詢 Favorite 表中是否已有該 (userId, stallId) 紀錄
6. **有就 DELETE（取消收藏）；沒有就 INSERT（新增收藏）**
7. 重定向回攤位詳情頁

這是「**toggle**」設計，同一個按鈕負責新增與刪除。

### Q13：使用者登入的完整流程？

對應檔案：`login.php`

1. 顯示登入表單
2. 用戶送出 → 後端接收 email、password
3. CSRF token 驗證
4. `SELECT * FROM User WHERE userEmail = ?` 用預備語句查詢
5. 比對密碼（明碼比對：`$u['userPassword'] === $password`）
6. 成功 → 將 userId 存入 `$_SESSION['user_id']`
7. 呼叫 `session_regenerate_id(true)` 防止 session fixation 攻擊
8. 重定向至首頁

### Q14：商家「待審核」的處理機制？

寫在 `includes/auth.php` 的 `require_vendor()`：

```php
function require_vendor() {
    $v = current_vendor();
    if (!$v) redirect(base_url('vendor/login.php'));
    if ($v['vendorStatus'] !== 'active') {
        unset($_SESSION['vendor_id']); // 強制登出
        redirect(base_url('vendor/login.php?err=pending'));
    }
    return $v;
}
```

雙重檢查：登入時檢查一次，每次進入後台頁面也再檢查一次。
若管理員中途把 active 改回 pending，下次該商家點任何頁面都會被踢出去。

### Q15：「人氣攤位」是怎麼排序的？

`index.php` 的 SQL：

```sql
SELECT s.*, ...
       (SELECT COUNT(*) FROM Comment c WHERE c.stallId = s.stallId) AS comment_count
FROM Stall s
WHERE s.status = 'active'
ORDER BY comment_count DESC, s.stallId DESC
LIMIT 6
```

依**評論數**由多到少排序，取前 6 個。
用了「**子查詢（correlated subquery）**」來計算每個攤位的評論數。

### Q16：可以用 JOIN 改寫人氣攤位的 SQL 嗎？

可以，例如：

```sql
SELECT s.*, COUNT(c.commentId) AS comment_count
FROM Stall s
LEFT JOIN Comment c ON c.stallId = s.stallId
WHERE s.status = 'active'
GROUP BY s.stallId
ORDER BY comment_count DESC
LIMIT 6
```

兩種寫法都對，子查詢在資料量小時可讀性較好；JOIN + GROUP BY 在大量資料時效能較佳。我們選子查詢是為了讓程式碼跟欄位對應更直覺。

### Q17：為什麼 `stall.php` 會用四個獨立的 SQL 查詢？不能合在一起嗎？

`stall.php` 進去要查：(1) 攤位資訊 (2) 商品 (3) 評論 (4) 是否已收藏。

理論上可以用 JOIN 合在一個大 SQL，但會發生：
- 因為攤位有多個商品、多個評論，JOIN 後會產生「**笛卡兒積**」 —— 例如 5 個商品 × 10 評論 = 50 列重複資料
- 後端要再做去重複處理，更麻煩
- 程式碼可讀性差

分開查詢雖然多了幾次 DB round-trip，但邏輯清楚、效能差距可忽略。

---

## 🔐 四、安全機制（4 題）

### Q18：你們怎麼防止 SQL Injection？

**全部使用 PDO 預備語句（Prepared Statements）**：

```php
$stmt = db()->prepare('SELECT * FROM User WHERE userEmail = ?');
$stmt->execute([$email]);
```

`?` 是參數佔位符，使用者輸入的資料絕不會被當成 SQL 程式碼執行。即使有人輸入 `' OR 1=1 --` 也只會被當作字串。

並且在 `db.php` 設了 `PDO::ATTR_EMULATE_PREPARES => false`，使用真正的伺服器端預備語句。

### Q19：怎麼防止 XSS（跨站腳本攻擊）？

所有輸出到 HTML 的變數都用 `e()` 函式包起來：

```php
function e(?string $s): string {
    return htmlspecialchars($s ?? '', ENT_QUOTES, 'UTF-8');
}
```

例如 `<?= e($user['userName']) ?>` —— 即使有人把 userName 取為 `<script>alert(1)</script>`，也只會被顯示成純文字，不會執行。

### Q20：CSRF Token 是什麼？怎麼用？

CSRF（跨站請求偽造）= 攻擊者誘導你的瀏覽器在不知情的情況下送出已登入的請求。

我們在每個表單都加了：

```html
<input type="hidden" name="csrf_token" value="<?= e(csrf_token()) ?>">
```

後端用 `csrf_check()` 驗證 POST 的 token 是否與 session 中的一致：

```php
if (!hash_equals($_SESSION['csrf_token'] ?? '', $_POST['csrf_token'] ?? '')) {
    die('CSRF 驗證失敗');
}
```

這樣攻擊者就算誘導你送出 POST，也拿不到正確的 token。

### Q21：密碼為什麼用明碼存放？這樣不危險嗎？

這是這次作業**為了方便測試**特別設定的。
正式上線時應該使用 `password_hash()` + `password_verify()` 進行 bcrypt 加密。

實際上，我們的程式碼結構是「**比對函式可替換**」的：
- 現在：`if ($u['userPassword'] === $password)`
- 改加密版：`if (password_verify($password, $u['userPassword']))`

只要改 1 行就能切換到加密版，是有意保留的彈性。

> （後記：Next.js 改寫版已經真的切成 `bcrypt` 雜湊儲存了，見 `lib/password.ts`。）

---

## 🎨 五、設計與細節（4 題）

### Q22：為什麼有三種 sidebar 檔案？（`vendor/_sidebar.php`、`admin/_sidebar.php`）

每個角色的後台選單項目不一樣：
- **商家** sidebar：儀表板、攤位、商品、評論回覆、登出
- **管理員** sidebar：總覽、公告、商家審核、使用者、登出

底線開頭（`_sidebar.php`）是**慣例**，表示「**這不是一個獨立頁面，只能被其他檔案 include**」。

### Q23：為什麼 stall_edit.php 既能新增又能編輯？

統一頁面減少程式碼重複（DRY 原則）：

```php
$stallId = (int)($_GET['id'] ?? 0);
$is_new  = ($stallId === 0);
$page_title = $is_new ? '新增攤位' : '編輯攤位';
```

- URL 沒帶 id → 是新增模式 → INSERT
- URL 帶 id（例如 `?id=5`） → 是編輯模式 → UPDATE

表單長得一樣，只是儲存時走不同分支，比寫兩個檔案省事。

### Q24：BASE_PATH 是做什麼的？為什麼需要它？

因為專案可能放在 htdocs 下不同名稱的資料夾（`daqing/`、`daqing-nightmarket-php/` 等），所有連結與 CSS、圖片路徑都要動態組出來。

`config/db.php` 定義：

```php
define('BASE_PATH', '/daqing-nightmarket-php/');
```

然後 `base_url('login.php')` 會回傳 `http://localhost/daqing-nightmarket-php/login.php`。

這樣搬家或改資料夾名稱時，只要改一個地方就好。

### Q25：篩選類別、搜尋關鍵字是怎麼動態組 SQL 的？

`stalls.php` 的做法：

```php
$sql = "SELECT ... FROM Stall WHERE status = 'active'";
$params = [];
if ($category !== '') {
    $sql .= ' AND category = :cat';
    $params[':cat'] = $category;
}
if ($keyword !== '') {
    $sql .= ' AND (stallName LIKE :kw OR description LIKE :kw)';
    $params[':kw'] = '%' . $keyword . '%';
}
$stmt = db()->prepare($sql);
$stmt->execute($params);
```

重點：**SQL 字串可以動態拼接，但變數一定要走 prepare 的參數綁定**，不能直接接到 SQL 字串裡。
這樣既靈活又安全，是 PDO 預備語句的標準用法。

---

## 🎯 加碼：可能會被問的小問題

### Q26：開發過程花了多久？分工怎麼分？
全組三人，從規劃到完成歷時約 6~8 週。
分工原則：依專長分前後端，組長負責整合與部署，三人都參與資料庫設計討論。


---

## 💡 答辯小技巧

1. **先講「在哪個檔案」再講做什麼** — 老師喜歡看到你對程式結構熟悉
2. **遇到不會的，誠實說「這部分主要是 OO 負責，但我知道大概是用...」** — 不要硬掰
3. **善用「為了 XXX 所以選擇 YYY」的句型** — 展現有思考過設計選擇，不是抄來的
4. **被問「為什麼不用更好的方法」時** — 回答「我們有考慮過 XXX，但因為時間/簡化/教學需求所以選擇現在的做法」

---

