-- ===========================================================
-- 線上排隊叫號系統 - 資料表
-- 使用方式：
--   1. 進入 phpMyAdmin，選擇 daqing_nightmarket 資料庫
--   2. 點「匯入」→ 上傳此檔 → 執行
--   （或在 SQL 標籤直接貼上以下內容執行）
-- ===========================================================

SET NAMES utf8mb4;

DROP TABLE IF EXISTS `Queue`;

CREATE TABLE `Queue` (
  `queueId`     INT AUTO_INCREMENT PRIMARY KEY,
  `stallId`     INT NOT NULL,
  `userId`      INT NOT NULL,
  `queueNumber` INT NOT NULL,
  `status`      VARCHAR(10) NOT NULL DEFAULT 'waiting',  -- waiting / called / done / cancelled
  `createdAt`   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  -- 同一個攤位的號碼不可重複（防止搶號撞號）
  UNIQUE KEY `uq_stall_number` (`stallId`, `queueNumber`),
  CONSTRAINT `fk_queue_stall` FOREIGN KEY (`stallId`)
    REFERENCES `Stall`(`stallId`) ON DELETE CASCADE,
  CONSTRAINT `fk_queue_user` FOREIGN KEY (`userId`)
    REFERENCES `User`(`userId`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
