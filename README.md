# 🏮 大慶夜市美食探索系統

> 一套以台中大慶夜市為主題的美食探索與管理平台，提供使用者瀏覽攤位、撰寫評論、收藏喜愛攤位，商家可自助管理攤位與商品，管理員可審核商家與發布公告。

---

## 📋 目錄

- [一、安裝部署](#一安裝部署)
- [二、預設帳號](#二預設帳號)
- [三、使用者操作流程](#三使用者操作流程)
- [四、商家操作流程](#四商家操作流程)
- [五、管理員操作流程](#五管理員操作流程)
- [六、常見問題](#六常見問題)

---

## 一、安裝部署

### 1️⃣ 環境需求

| 項目 | 要求 |
|------|------|
| 作業系統 | Windows / macOS / Linux |
| Web 伺服器 | XAMPP（已安裝 Apache + MySQL + PHP 8.0+） |
| 瀏覽器 | Chrome / Edge / Firefox / Safari |

### 2️⃣ 放置專案檔案

把整個 `daqing-nightmarket-php` 資料夾複製到 **XAMPP 的 htdocs** 目錄底下：

**Windows：**
```
C:\xampp\htdocs\daqing-nightmarket-php\
```

**macOS：**
```
/Applications/XAMPP/xamppfiles/htdocs/daqing-nightmarket-php/
```

放好後資料夾結構應該長這樣：

```
htdocs/
└── daqing-nightmarket-php/
    ├── admin/
    ├── assets/
    ├── config/
    ├── includes/
    ├── sql/
    ├── vendor/
    ├── index.php
    ├── login.php
    ├── ...
    └── README.md
```

### 3️⃣ 確認 BASE_PATH 設定

打開 `config/db.php`，確認第 11 行附近的 `BASE_PATH` 設定：

```php
define('BASE_PATH', '/daqing-nightmarket-php/');
```

⚠️ **重要：** `BASE_PATH` 必須跟你實際的資料夾名稱一樣，前後都要有斜線。
例如資料夾叫 `daqing`，這裡就要寫 `/daqing/`。

### 4️⃣ 啟動 XAMPP

開啟 XAMPP Control Panel，啟動以下兩個服務：

- ✅ **Apache**
- ✅ **MySQL**

兩個按下「Start」變綠色就成功了。

### 5️⃣ 建立資料庫

1. 瀏覽器打開 `http://localhost/phpmyadmin`
2. 左側點選「**新增**」(New)
3. 輸入資料庫名稱：**`daqing_nightmarket`**
4. 編碼選擇：**`utf8mb4_unicode_ci`**
5. 點「**建立**」

### 6️⃣ 匯入資料表結構

1. 在 phpMyAdmin 左側點剛建立的 `daqing_nightmarket` 資料庫
2. 上方點「**匯入**」(Import) 標籤
3. 點「選擇檔案」→ 選擇專案中的 `sql/schema.sql`
4. 拉到頁面最下方點「**執行**」

匯入成功後，左側應該看到 8 張資料表：
`Admin`、`Announcement`、`Comment`、`Favorite`、`Product`、`Stall`、`User`、`Vendor`

### 7️⃣ 開啟網站

瀏覽器打開：

```
http://localhost/daqing-nightmarket-php/
```

如果看到首頁顯示公告、類別、人氣攤位卡片，就代表安裝成功！🎉

---

## 二、預設帳號

| 角色 | 登入網址 | 帳號 | 密碼 |
|------|---------|------|------|
| 一般使用者 | `/login.php` | `user@test.com` | `user123` |
| 一般使用者 | `/login.php` | `wang@test.com` | `user123` |
| 一般使用者 | `/login.php` | `test1@test.com` | `test123` |
| 商家（已通過） | `/vendor/login.php` | `vendor1@test.com` | `vendor123` |
| 商家（已通過） | `/vendor/login.php` | `vendor2@test.com` | `vendor123` |
| 商家（待審核） | `/vendor/login.php` | `vendor3@test.com` | `vendor123` |
| 商家（已通過） | `/vendor/login.php` | `vendortest@test.com` | `test123` |
| 管理員 | `/admin/login.php` | `admin` | `admin123` |

---

## 三、使用者操作流程

> 一般使用者可以瀏覽攤位、撰寫評論、收藏喜愛的攤位。

### 🔹 註冊新帳號

1. 進入首頁 `http://localhost/daqing-nightmarket-php/`
2. 右上角導覽列點「**註冊**」
3. 填寫資料：
   - **使用者名稱**（最多 20 字）
   - **電子郵件**（必須包含 `@`，且不可重複）
   - **密碼**（至少 6 個字元）
   - **確認密碼**（要跟密碼一致）
4. 點「**註冊**」按鈕
5. 註冊成功會自動登入並導向首頁

### 🔹 登入

1. 點右上角「**登入**」
2. 輸入電子郵件與密碼
3. 點「**登入**」

### 🔹 瀏覽攤位

#### 從首頁瀏覽
- 首頁會顯示「人氣攤位」（依評論數排序的前 6 個攤位）
- 點任一攤位卡片即可進入詳情頁

#### 從攤位列表瀏覽
1. 點上方導覽列「**攤位列表**」
2. 列表頁可以：
   - 用上方搜尋框輸入**關鍵字**搜尋（攤位名稱或描述）
   - 點下方類別標籤（**炸物 / 飲料 / 小吃 / 甜點 / 燒烤 / 湯品 / 滷味 / 海鮮 / 素食 / 異國料理**）篩選
   - 點「**全部**」標籤可以清除篩選

### 🔹 查看攤位詳情

點任一攤位後，會看到：
- 攤位封面圖、名稱、類別、營業時間、平均星等
- **招牌商品**清單（含價格）
- **評論區**（其他用戶的評分、文字評論、商家回覆）

### 🔹 收藏攤位

1. 進入想收藏的攤位詳情頁
2. 在攤位資訊區塊下方，點「**❤️ 加入收藏**」按鈕
3. 收藏成功後按鈕會變成「**💔 取消收藏**」
4. 想再次取消，只要再點一下即可

### 🔹 查看我的收藏

1. 登入後，右上角導覽列會出現「**我的收藏**」
2. 點進去會看到所有收藏的攤位卡片
3. 點任一卡片可進入該攤位詳情

### 🔹 撰寫評論

1. **必須先登入**，未登入會顯示「登入後即可發表評論」
2. 進入想評論的攤位詳情頁
3. 拉到評論區，會看到評論表單：
   - **星等評分**：1 顆星 ~ 5 顆星
   - **評論內容**：最多 200 字（可空白）
4. 點「**送出評論**」
5. 評論會立即出現在評論區頂端

### 🔹 登出

點右上角「**登出**」即可。

---

## 四、商家操作流程

> 商家需先**申請帳號 → 等待管理員審核 → 審核通過後才能登入後台**管理攤位與商品。

### 🔹 申請商家帳號

1. 點右上角「**商家登入**」
2. 點「**申請商家帳號**」連結
3. 填寫資料：
   - **商家名稱**（最多 20 字）
   - **電子郵件**（不可重複）
   - **聯絡電話**（選填）
   - **密碼**（至少 6 個字元）
   - **確認密碼**
4. 點「**申請**」
5. 申請後會顯示「請等待管理員審核」訊息
6. ⚠️ **此時還無法登入**，必須等管理員到後台核准

### 🔹 商家登入

1. 點右上角「**商家登入**」
2. 輸入電子郵件與密碼
3. 點「**登入**」
4. **若狀態為「審核中」**：會顯示「您的商家帳號尚未通過審核」，請聯絡管理員
5. **若狀態為「已通過」**：會直接進入商家儀表板

### 🔹 商家儀表板

登入後看到的首頁，左側為功能選單，右側顯示：
- **攤位數**、**商品數**、**評論數**、**待回覆評論數**
- **快速操作**按鈕（新增攤位、管理攤位/商品、回覆評論）

### 🔹 攤位管理

#### 新增攤位
1. 左側選單點「**🏪 攤位管理**」
2. 點「**➕ 新增攤位**」
3. 填寫：
   - **攤位名稱** *（必填，最多 30 字）*
   - **類別** *（必選，10 種預設類別）*
   - **描述**（選填，最多 200 字）
   - **營業時間**（例如：`17:00-23:00`）
   - **攤位圖片 URL**（建議用 Unsplash 等免費圖庫的網址）
   - **狀態**：上架中 / 下架
4. 點「**儲存**」
5. 列表會顯示新增的攤位

#### 編輯攤位
1. 在攤位列表找到該攤位
2. 點「**編輯**」按鈕
3. 修改後點「**儲存**」

#### 預覽攤位
1. 在攤位列表點「**預覽**」按鈕
2. 會在新分頁開啟該攤位的前台詳情頁

#### 刪除攤位
1. 點「**刪除**」按鈕
2. 跳出確認視窗 → 點「確定」
3. ⚠️ **注意：** 刪除攤位會連帶刪除該攤位的所有商品、評論、收藏紀錄

### 🔹 商品管理

#### 新增商品
1. 左側選單點「**🍱 商品管理**」
2. 點「**➕ 新增商品**」
3. 填寫：
   - **所屬攤位** *（必選，從你的攤位中選一個）*
   - **商品名稱** *（必填）*
   - **價格** *（必填，新台幣，整數）*
   - **商品描述**（選填）
   - **商品圖片 URL**（選填）
4. 點「**儲存**」

#### 依攤位篩選商品
- 在商品列表上方點任一攤位名稱，可只看該攤位的商品

#### 編輯 / 刪除商品
- 在商品列表點「編輯」或「刪除」按鈕

### 🔹 評論回覆

1. 左側選單點「**💬 評論回覆**」
2. 上方可篩選：**全部 / 未回覆 / 已回覆**
3. 找到要回覆的評論，在下方輸入框輸入回覆內容（最多 300 字）
4. 點「**送出回覆**」
5. 回覆會立即顯示在前台攤位詳情頁的該則評論下方

#### 修改 / 刪除回覆
- **更新**：直接修改文字後點「更新回覆」
- **刪除**：點「刪除回覆」

### 🔹 商家登出

左側選單最下方點「**🚪 登出**」。

---

## 五、管理員操作流程

> 管理員負責整個系統的**商家審核、公告發布、使用者管理**。

### 🔹 管理員登入

1. 輸入：
   - **管理員帳號**：`admin`
   - **密碼**：`admin123`
2. 點「**登入**」

### 🔹 管理員總覽

登入後會看到**統計儀表板**，顯示 7 個關鍵指標：

| 指標 | 說明 |
|------|------|
| 👤 使用者數 | 系統總註冊使用者 |
| 🏪 商家數 | 系統總商家（含所有狀態） |
| ⏳ 待審核商家 | 還沒審核的商家數（紅字代表有待處理） |
| 🍜 攤位總數 | 所有商家的攤位 |
| 🍱 商品數 | 所有攤位的商品 |
| 💬 評論數 | 全站評論 |
| 📢 公告數 | 已發布的公告 |

### 🔹 公告管理

#### 新增公告
1. 左側選單點「**📢 公告管理**」
2. 上方表單填寫：
   - **標題** *（必填，最多 50 字）*
   - **內容** *（必填，最多 500 字）*
3. 點「**新增**」
4. 公告會立即在首頁顯示

#### 編輯公告
1. 在下方公告列表找到要編輯的公告
2. 點「**編輯**」按鈕
3. 上方表單會帶入該公告的資料
4. 修改後點「**更新**」

#### 刪除公告
1. 在公告列表點「**刪除**」
2. 確認後即會刪除

### 🔹 商家審核（核心功能）

> 新申請的商家預設狀態為「**待審核**」，必須由管理員核准才能使用後台。

1. 左側選單點「**🏪 商家審核**」
2. 上方可篩選：**全部 / 待審核 / 已通過 / 已拒絕**
3. 預設會把待審核商家排在最上方

#### 通過商家申請
1. 找到狀態為「⏳ 待審核」的商家
2. 點「**通過**」按鈕
3. 該商家狀態立即變為「✅ 已通過」，可以登入後台

#### 拒絕商家申請
1. 點「**拒絕**」按鈕
2. 確認後狀態變為「❌ 已拒絕」
3. 該商家無法登入

#### 重新審核
- 「已拒絕」的商家可以再點「**通過**」
- 「已通過」的商家可以再點「**拒絕**」（暫停其登入權限）

#### 刪除商家
1. 點「**刪除**」按鈕
2. ⚠️ **注意：** 會連帶刪除該商家所有攤位、商品、相關評論與收藏紀錄，**無法復原**

### 🔹 使用者管理

1. 左側選單點「**👤 使用者管理**」
2. 列表會顯示所有註冊使用者，包含：
   - ID、名稱、Email、角色
   - 該使用者的評論數與收藏數
3. 上方可用名稱或 Email 搜尋

#### 刪除使用者
1. 點「**刪除**」按鈕
2. ⚠️ **注意：** 會連帶刪除該使用者所有評論與收藏

### 🔹 管理員登出

左側選單最下方點「**🚪 登出**」。

---

## 六、常見問題

### Q1：為什麼網頁打開只有純文字、沒有樣式？
代表 CSS 沒載入，通常是 `BASE_PATH` 設錯了。
打開 `config/db.php`，確認 `define('BASE_PATH', '/你的資料夾名/')` 與實際資料夾名稱完全相同。

### Q2：「資料庫連線失敗」錯誤
- 確認 XAMPP 的 MySQL 已啟動（變綠色）
- 確認資料庫名稱是 `daqing_nightmarket`
- 確認 `config/db.php` 的 `DB_USER='root'`、`DB_PASS=''`（XAMPP 預設）

### Q3：MySQL 啟動失敗
通常是 3306 port 被佔用。可在 XAMPP 設定中改成 3307，
然後 `config/db.php` 把 `DB_PORT` 改成 `'3307'`。

### Q4：登入時顯示「電子郵件或密碼錯誤」
- 確認密碼是否正確（user 是 `user123`、vendor 是 `vendor123`、admin 是 `admin123`）
- 大小寫要一致
- 如果改過密碼，phpMyAdmin 確認密碼欄位是「明碼」

### Q5：商家登入顯示「尚未通過審核」
這是正常的。商家狀態為 `pending` 不能登入。
請改用 `vendor1@test.com`（已通過）測試，
或進管理員後台 `/admin/vendors.php` 把該商家設為「通過」。

### Q6：圖片無法顯示
攤位與商品的圖片是用 URL 連結，確保填的網址：
- 是 `https://` 開頭
- 圖片是公開可訪問的
- 建議使用 [Unsplash](https://unsplash.com/) 或 [Pexels](https://pexels.com/) 的圖片網址

### Q7：找不到 phpMyAdmin
網址是 `http://localhost/phpmyadmin`（不是 https），
且必須先啟動 XAMPP 的 Apache。

### Q8：刪掉資料想重來
回 phpMyAdmin → 點 `daqing_nightmarket` 資料庫 → 上方「操作」→ 「刪除資料庫」→
重新建立 → 重新匯入 `sql/schema.sql` 即可恢復預設範例資料。

---

## 📁 系統檔案結構

```
daqing-nightmarket-php/
├── config/
│   └── db.php                      # 資料庫連線、BASE_PATH 設定
├── includes/
│   ├── auth.php                    # Session 驗證、CSRF 保護
│   ├── header.php                  # 共用頁首（導覽列）
│   └── footer.php                  # 共用頁尾
├── sql/
│   └── schema.sql                  # 資料庫結構與範例資料
├── assets/
│   └── style.css                   # 整站樣式
│
├── index.php                       # 首頁
├── stalls.php                      # 攤位列表
├── stall.php                       # 攤位詳情
├── login.php / register.php        # 使用者登入 / 註冊
├── logout.php                      # 使用者登出
├── favorites.php                   # 我的收藏
├── favorite.php                    # 收藏切換 (POST handler)
├── comment.php                     # 評論送出 (POST handler)
│
├── vendor/                         # 🏪 商家後台
│   ├── login.php / register.php    # 商家登入 / 申請
│   ├── logout.php                  # 商家登出
│   ├── dashboard.php               # 商家儀表板
│   ├── stalls.php / stall_edit.php # 攤位管理
│   ├── products.php / product_edit.php  # 商品管理
│   └── comments.php                # 評論回覆
│
└── admin/                          # ⚙️ 管理員後台
    ├── login.php / logout.php
    ├── index.php                   # 管理員總覽
    ├── announcements.php           # 公告管理
    ├── vendors.php                 # 商家審核
    └── users.php                   # 使用者管理
```

---

## 🗄️ 資料表結構

| 資料表 | 用途 | 主要欄位 |
|--------|------|----------|
| `User` | 一般使用者 | userId, userName, userEmail, userPassword, userRole |
| `Vendor` | 商家 | vendorId, vendorName, vendorEmail, vendorPassword, vendorStatus |
| `Stall` | 攤位 | stallId, vendorId, stallName, category, description, imageUrl, status |
| `Product` | 商品 | productId, stallId, productName, price, productDesc, imageUrl |
| `Comment` | 評論 | commentId, userId, stallId, rating, content, reply, commentDate |
| `Favorite` | 收藏 | favoriteId, userId, stallId（UNIQUE 組合鍵） |
| `Announcement` | 公告 | announceId, title, content, publishDate |
| `Admin` | 管理員 | adminId, adminName, adminPassword |

---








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
