-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- 主機： localhost
-- 產生時間： 2026 年 06 月 03 日 18:50
-- 伺服器版本： 10.4.28-MariaDB
-- PHP 版本： 8.0.28

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- 資料庫： `daqing_nightmarket`
--

-- --------------------------------------------------------

--
-- 資料表結構 `Admin`
--

CREATE TABLE `Admin` (
  `adminId` int(11) NOT NULL,
  `adminName` varchar(20) NOT NULL,
  `adminPassword` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- 傾印資料表的資料 `Admin`
--

INSERT INTO `Admin` (`adminId`, `adminName`, `adminPassword`) VALUES
(1, 'admin', 'admin123');

-- --------------------------------------------------------

--
-- 資料表結構 `Announcement`
--

CREATE TABLE `Announcement` (
  `announceId` int(11) NOT NULL,
  `title` varchar(50) NOT NULL,
  `content` varchar(500) NOT NULL,
  `publishDate` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- 傾印資料表的資料 `Announcement`
--

INSERT INTO `Announcement` (`announceId`, `title`, `content`, `publishDate`) VALUES
(1, '🎉 系統上線公告', '大慶夜市美食探索系統正式上線！歡迎大家踴躍使用，留下您的評論與心得。', '2026-05-03 17:42:46'),
(2, '📢 五月活動預告', '五月份將舉辦「美食票選活動」，敬請期待詳細辦法。', '2026-05-03 17:42:46'),
(3, '⏰ 營業時間調整', '部分攤位因應節慶調整營業時間，請依各攤位最新公告為準。', '2026-05-03 17:42:46'),
(6, '影片測試', '影片測試', '2026-05-06 16:03:38');

-- --------------------------------------------------------

--
-- 資料表結構 `Comment`
--

CREATE TABLE `Comment` (
  `commentId` int(11) NOT NULL,
  `userId` int(11) NOT NULL,
  `stallId` int(11) NOT NULL,
  `rating` int(11) NOT NULL,
  `content` varchar(200) DEFAULT NULL,
  `commentDate` timestamp NOT NULL DEFAULT current_timestamp(),
  `reply` varchar(300) DEFAULT NULL
) ;

-- --------------------------------------------------------

--
-- 資料表結構 `Favorite`
--

CREATE TABLE `Favorite` (
  `favoriteId` int(11) NOT NULL,
  `userId` int(11) NOT NULL,
  `stallId` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- 資料表結構 `Product`
--

CREATE TABLE `Product` (
  `productId` int(11) NOT NULL,
  `stallId` int(11) NOT NULL,
  `productName` varchar(30) NOT NULL,
  `price` int(11) NOT NULL,
  `productDesc` varchar(100) DEFAULT NULL,
  `imageUrl` varchar(500) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- 傾印資料表的資料 `Product`
--

INSERT INTO `Product` (`productId`, `stallId`, `productName`, `price`, `productDesc`, `imageUrl`) VALUES
(1, 1, '辣味雞排', 70, '大慶現炸雞排的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(2, 1, '原味雞排', 70, '大慶現炸雞排的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(3, 1, '雞米花', 60, '大慶現炸雞排的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(4, 2, '冬瓜檸檬', 45, '老王手作飲料的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(5, 2, '紅茶', 30, '老王手作飲料的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(6, 2, '青草茶', 35, '老王手作飲料的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(7, 3, '蚵仔煎', 80, '阿婆古早味臭豆腐的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(8, 3, '大腸包小腸', 65, '阿婆古早味臭豆腐的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(9, 3, '臭豆腐', 60, '阿婆古早味臭豆腐的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(10, 4, '銅鑼燒', 45, '夜市紅豆餅的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(11, 4, '麻糬', 30, '夜市紅豆餅的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(12, 4, '車輪餅', 20, '夜市紅豆餅的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(13, 5, '炭烤雞腿', 90, '阿伯炭火燒烤的招牌商品', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400'),
(14, 5, '烤魷魚', 100, '阿伯炭火燒烤的招牌商品', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400'),
(15, 5, '烤雞翅', 50, '阿伯炭火燒烤的招牌商品', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400'),
(16, 6, '炸雞翅', 68, '大慶雞翅的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(17, 6, '雞米花', 62, '大慶雞翅的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(18, 6, '炸花枝丸', 79, '大慶雞翅的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(19, 7, '韓式炸雞', 125, '首爾泰式炒麵的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(20, 8, '青草茶', 44, '阿姨冬瓜茶的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(21, 9, '素水餃', 42, '健康素食便當的招牌商品', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400'),
(22, 9, '素食便當', 76, '健康素食便當的招牌商品', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400'),
(23, 10, '銅鑼燒', 45, '法式雞蛋糕的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(24, 10, '豆花', 46, '法式雞蛋糕的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(25, 11, '麻油雞湯', 120, '阿嬤四神湯的招牌商品', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400'),
(26, 11, '排骨酥湯', 79, '阿嬤四神湯的招牌商品', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400'),
(27, 11, '四神湯', 67, '阿嬤四神湯的招牌商品', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400'),
(28, 12, '烤花枝', 87, '老師傅烤牛排的招牌商品', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400'),
(29, 13, '烤雞翅', 49, '直火烤魷魚的招牌商品', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400'),
(30, 13, '烤玉米', 53, '直火烤魷魚的招牌商品', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400'),
(31, 14, '滷肉飯', 46, '老店香腸的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(32, 14, '麵線', 52, '老店香腸的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(33, 15, '蚵仔煎', 77, '深夜潤餅的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(34, 15, '大腸包小腸', 72, '深夜潤餅的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(35, 15, '麵線', 57, '深夜潤餅的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(36, 16, '印度咖哩飯', 113, '伊斯坦堡日式可麗餅的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(37, 17, '酸辣湯', 48, '溫暖排骨酥湯的招牌商品', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400'),
(38, 17, '排骨酥湯', 74, '溫暖排骨酥湯的招牌商品', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400'),
(39, 17, '麻油雞湯', 121, '溫暖排骨酥湯的招牌商品', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400'),
(40, 18, '麵線', 48, '正宗大腸包小腸的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(41, 18, '臭豆腐', 66, '正宗大腸包小腸的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(42, 19, '炭烤雞腿', 89, '老師傅烤肉串的招牌商品', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400'),
(43, 19, '烤魷魚', 99, '老師傅烤肉串的招牌商品', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400'),
(44, 20, '炸魷魚', 106, '新鮮海鮮串的招牌商品', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400'),
(45, 20, '烤蝦串', 89, '新鮮海鮮串的招牌商品', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400'),
(46, 20, '烤透抽', 159, '新鮮海鮮串的招牌商品', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400'),
(47, 21, '烏龍綠', 42, '清涼珍珠奶茶的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(48, 22, '炸雞翅', 70, '老王鹽酥雞的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(49, 22, '鹽酥雞', 81, '老王鹽酥雞的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(50, 22, '雞米花', 59, '老王鹽酥雞的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(51, 23, '印度咖哩飯', 118, '伊斯坦堡越南春捲的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(52, 24, '蛤蜊湯', 95, '正宗羊肉爐的招牌商品', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400'),
(53, 24, '四神湯', 58, '正宗羊肉爐的招牌商品', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400'),
(54, 24, '貢丸湯', 42, '正宗羊肉爐的招牌商品', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400'),
(55, 25, '奶油雞蛋糕', 59, '日式麻糬的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(56, 25, '紅豆餅', 13, '日式麻糬的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(57, 26, '炸甜不辣', 57, '神級雞排的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(58, 26, '辣味雞排', 66, '神級雞排的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(59, 27, '大腸包小腸', 64, '祖傳臭豆腐的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(60, 27, '滷肉飯', 41, '祖傳臭豆腐的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(61, 27, '麵線', 54, '祖傳臭豆腐的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(62, 28, '芋圓豆花', 55, '可愛車輪餅的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(63, 28, '車輪餅', 16, '可愛車輪餅的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(64, 28, '銅鑼燒', 42, '可愛車輪餅的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(65, 29, '蚵仔煎', 76, '老牌米血糕的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(66, 29, '滷肉飯', 37, '老牌米血糕的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(67, 29, '大腸包小腸', 73, '老牌米血糕的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(68, 30, '韓式炸雞', 129, '曼谷印度咖哩的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(69, 30, '章魚燒', 85, '曼谷印度咖哩的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(70, 31, '冬瓜檸檬', 42, '台灣青草茶的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(71, 31, '紅茶', 32, '台灣青草茶的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(72, 31, '養樂多綠', 51, '台灣青草茶的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(73, 32, '烤魷魚', 98, '深夜烤雞屁股的招牌商品', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400'),
(74, 32, '炭烤雞腿', 89, '深夜烤雞屁股的招牌商品', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400'),
(75, 32, '烤花枝', 83, '深夜烤雞屁股的招牌商品', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400'),
(76, 33, '青草茶', 40, '阿姨烏龍茶的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(77, 34, '麻糬', 26, '法式麻糬的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(78, 34, '豆花', 35, '法式麻糬的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(79, 35, '排骨酥湯', 68, '傳統酸辣湯的招牌商品', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400'),
(80, 35, '蛤蜊湯', 87, '傳統酸辣湯的招牌商品', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400'),
(81, 36, '臭豆腐', 64, '深夜臭豆腐的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(82, 37, '排骨酥湯', 69, '傳統麻油雞的招牌商品', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400'),
(83, 37, '貢丸湯', 42, '傳統麻油雞的招牌商品', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400'),
(84, 38, '水煎包', 37, '古早味蚵嗲的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(85, 38, '大腸包小腸', 68, '古早味蚵嗲的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(86, 39, '肉圓', 47, '老牌水煎包的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(87, 39, '水煎包', 37, '老牌水煎包的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(88, 40, '雞米花', 67, '神級炸地瓜的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(89, 40, '炸甜不辣', 55, '神級炸地瓜的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(90, 41, '炸花枝丸', 75, '老王炸甜不辣的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(91, 41, '鹽酥雞', 88, '老王炸甜不辣的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(92, 41, '雞米花', 58, '老王炸甜不辣的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(93, 42, '麻辣燙', 88, '夜市滷豆乾的招牌商品', 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400'),
(94, 42, '滷雞腳', 37, '夜市滷豆乾的招牌商品', 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400'),
(95, 42, '滷豆乾', 30, '夜市滷豆乾的招牌商品', 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400'),
(96, 43, '沙威瑪', 94, '曼谷韓式炸雞的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(97, 43, '章魚燒', 81, '曼谷韓式炸雞的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(98, 44, '綜合滷味', 101, '招牌滷牛筋的招牌商品', 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400'),
(99, 44, '滷豆乾', 33, '招牌滷牛筋的招牌商品', 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400'),
(100, 44, '滷海帶', 25, '招牌滷牛筋的招牌商品', 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400'),
(101, 45, '烤生蠔', 55, '產地直送蛤蜊的招牌商品', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400'),
(102, 45, '烤蝦串', 77, '產地直送蛤蜊的招牌商品', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400'),
(103, 45, '海鮮粥', 92, '產地直送蛤蜊的招牌商品', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400'),
(104, 46, '烤魷魚', 109, '老師傅烤甜不辣的招牌商品', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400'),
(105, 46, '炭烤雞腿', 98, '老師傅烤甜不辣的招牌商品', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400'),
(106, 47, '泰式炒河粉', 102, '東京土耳其沙威瑪的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(107, 47, '印度咖哩飯', 110, '東京土耳其沙威瑪的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(108, 47, '沙威瑪', 104, '東京土耳其沙威瑪的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(109, 48, '雞米花', 68, '阿婆可樂餅的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(110, 48, '炸花枝丸', 79, '阿婆可樂餅的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(111, 48, '炸雞翅', 60, '阿婆可樂餅的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(112, 49, '海鮮粥', 99, '產地直送炸蝦的招牌商品', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400'),
(113, 49, '炸魷魚', 97, '產地直送炸蝦的招牌商品', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400'),
(114, 49, '烤透抽', 154, '產地直送炸蝦的招牌商品', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400'),
(115, 50, '芋圓豆花', 54, '法式仙草的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(116, 51, '奶油雞蛋糕', 58, '甜甜愛玉冰的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(117, 52, '滷豆乾', 29, '古早味滷豬耳朵的招牌商品', 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400'),
(118, 53, '滷雞腳', 48, '古早味滷牛筋的招牌商品', 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400'),
(119, 53, '滷豆乾', 35, '古早味滷牛筋的招牌商品', 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400'),
(120, 54, '原味雞排', 65, '招牌炸杏鮑菇的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(121, 54, '炸雞翅', 57, '招牌炸杏鮑菇的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(122, 54, '薯條', 58, '招牌炸杏鮑菇的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(123, 55, '肉圓', 52, '阿嬤肉圓的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(124, 55, '水煎包', 38, '阿嬤肉圓的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(125, 56, '麻辣燙', 77, '正宗麻辣燙的招牌商品', 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400'),
(126, 57, '鹽酥雞', 90, '大慶可樂餅的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(127, 58, '青草茶', 35, '清涼青草茶的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(128, 58, '養樂多綠', 49, '清涼青草茶的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(129, 58, '珍珠奶茶', 53, '清涼青草茶的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(130, 59, '泰式炒河粉', 102, '正宗印度咖哩的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(131, 60, '冬瓜檸檬', 53, '古早味蘆薈飲的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(132, 61, '酸辣湯', 49, '溫暖魚丸湯的招牌商品', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400'),
(133, 61, '貢丸湯', 48, '溫暖魚丸湯的招牌商品', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400'),
(134, 62, '水煎包', 38, '深夜豬血糕的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(135, 62, '大腸包小腸', 70, '深夜豬血糕的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(136, 63, '芋圓豆花', 65, '甜甜豆花的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(137, 63, '豆花', 45, '甜甜豆花的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(138, 63, '紅豆餅', 15, '甜甜豆花的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(139, 64, '烤透抽', 151, '基隆海鮮粥的招牌商品', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400'),
(140, 64, '烤生蠔', 47, '基隆海鮮粥的招牌商品', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400'),
(141, 65, '銅鑼燒', 40, '手作芋圓的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(142, 65, '芋圓豆花', 52, '手作芋圓的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(143, 65, '麻糬', 34, '手作芋圓的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(144, 66, '車輪餅', 26, '手作銅鑼燒的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(145, 66, '麻糬', 38, '手作銅鑼燒的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(146, 67, '素水餃', 50, '蓮花素麵的招牌商品', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400'),
(147, 68, '青草茶', 39, '在地抹茶的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(148, 68, '烏龍綠', 38, '在地抹茶的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(149, 69, '奶油雞蛋糕', 46, '法式冰淇淋的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(150, 69, '豆花', 44, '法式冰淇淋的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(151, 69, '紅豆餅', 14, '法式冰淇淋的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(152, 70, '炸魷魚', 103, '澎湖生蠔的招牌商品', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400'),
(153, 70, '烤生蠔', 60, '澎湖生蠔的招牌商品', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400'),
(154, 71, '紅茶', 29, '阿姨冬瓜茶的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(155, 72, '越南春捲', 69, '首爾韓式炸雞的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(156, 72, '韓式炸雞', 129, '首爾韓式炸雞的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(157, 72, '沙威瑪', 99, '首爾韓式炸雞的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(158, 73, '韓式炸雞', 121, '河內印度咖哩的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(159, 74, '烤雞翅', 59, '直火烤雞翅的招牌商品', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400'),
(160, 75, '沙威瑪', 98, '伊斯坦堡印度咖哩的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(161, 75, '泰式炒河粉', 101, '伊斯坦堡印度咖哩的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(162, 75, '韓式炸雞', 128, '伊斯坦堡印度咖哩的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(163, 76, '養樂多綠', 49, '在地珍珠奶茶的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(164, 77, '越南春捲', 70, '首爾韓式年糕的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(165, 77, '印度咖哩飯', 119, '首爾韓式年糕的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(166, 78, '珍珠奶茶', 57, '台灣養樂多的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(167, 79, '沙威瑪', 103, '正宗印度咖哩的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(168, 79, '章魚燒', 90, '正宗印度咖哩的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(169, 79, '韓式炸雞', 117, '正宗印度咖哩的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(170, 80, '烤蝦串', 88, '東港烤秋刀魚的招牌商品', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400'),
(171, 81, '烤蝦串', 87, '東港烤秋刀魚的招牌商品', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400'),
(172, 81, '烤生蠔', 45, '東港烤秋刀魚的招牌商品', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400'),
(173, 82, '素丸湯', 51, '素食素食便當的招牌商品', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400'),
(174, 82, '素肉羹', 63, '素食素食便當的招牌商品', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400'),
(175, 83, '素水餃', 49, '淨心素丸湯的招牌商品', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400'),
(176, 83, '素食便當', 75, '淨心素丸湯的招牌商品', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400'),
(177, 83, '素肉羹', 68, '淨心素丸湯的招牌商品', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400'),
(178, 84, '木瓜牛奶', 64, '清涼蘆薈飲的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(179, 85, '素水餃', 46, '養生素丸湯的招牌商品', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400'),
(180, 85, '素丸湯', 49, '養生素丸湯的招牌商品', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400'),
(181, 86, '冬瓜檸檬', 49, '古早味抹茶的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(182, 87, '越南春捲', 65, '伊斯坦堡日式章魚燒的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(183, 87, '沙威瑪', 96, '伊斯坦堡日式章魚燒的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(184, 87, '印度咖哩飯', 112, '伊斯坦堡日式章魚燒的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(185, 88, '沙威瑪', 105, '河內越南春捲的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(186, 88, '印度咖哩飯', 106, '河內越南春捲的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(187, 88, '韓式炸雞', 119, '河內越南春捲的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(188, 89, '素肉羹', 59, '禪意素麵的招牌商品', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400'),
(189, 89, '素食便當', 88, '禪意素麵的招牌商品', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400'),
(190, 90, '臭豆腐', 67, '老牌潤餅的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(191, 90, '肉圓', 50, '老牌潤餅的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(192, 90, '滷肉飯', 50, '老牌潤餅的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(193, 91, '素丸湯', 48, '健康蔬食小吃的招牌商品', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400'),
(194, 92, '冬瓜檸檬', 51, '小琉球綠茶的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(195, 93, '麻油雞湯', 120, '正宗酸辣湯的招牌商品', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400'),
(196, 94, '青草茶', 44, '純手作楊枝甘露的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(197, 94, '冬瓜檸檬', 48, '純手作楊枝甘露的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(198, 95, '薯條', 53, '極品雞米花的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(199, 95, '雞米花', 69, '極品雞米花的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(200, 95, '炸雞翅', 64, '極品雞米花的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(201, 96, '車輪餅', 24, '手作蔥抓餅的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(202, 96, '豆花', 35, '手作蔥抓餅的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(203, 97, '滷豆乾', 31, '正宗滷味的招牌商品', 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400'),
(204, 97, '滷雞腳', 42, '正宗滷味的招牌商品', 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400'),
(205, 98, '豆花', 49, '法式蘋果派的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(206, 99, '鹽酥雞', 79, '師傅炸豆腐的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(207, 99, '辣味雞排', 76, '師傅炸豆腐的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(208, 100, '素肉羹', 57, '禪意素丸湯的招牌商品', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400'),
(209, 100, '素水餃', 44, '禪意素丸湯的招牌商品', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400'),
(210, 101, '車輪餅', 29, '手作蔥抓餅的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(211, 101, '紅豆餅', 21, '手作蔥抓餅的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(212, 102, '烤魷魚', 97, '阿伯烤牛排的招牌商品', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400'),
(213, 102, '烤花枝', 89, '阿伯烤牛排的招牌商品', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400'),
(214, 102, '炭烤香腸', 39, '阿伯烤牛排的招牌商品', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400'),
(215, 103, '滷雞腳', 39, '老牌關東煮的招牌商品', 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400'),
(216, 104, '滷蛋', 13, '阿婆滷海帶的招牌商品', 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400'),
(217, 105, '炸魷魚', 98, '新鮮烤秋刀魚的招牌商品', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400'),
(218, 105, '烤蝦串', 86, '新鮮烤秋刀魚的招牌商品', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400'),
(219, 106, '素肉羹', 61, '養生素麵的招牌商品', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400'),
(220, 106, '素食便當', 75, '養生素麵的招牌商品', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400'),
(221, 107, '炸雞翅', 62, '黃金可樂餅的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(222, 107, '薯條', 55, '黃金可樂餅的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(223, 107, '辣味雞排', 69, '黃金可樂餅的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(224, 108, '泰式炒河粉', 95, '正宗印度咖哩的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(225, 109, '臭豆腐', 68, '阿婆蔥油餅的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(226, 109, '蚵仔煎', 78, '阿婆蔥油餅的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(227, 110, '紅茶', 34, '小琉球青草茶的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(228, 110, '烏龍綠', 49, '小琉球青草茶的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(229, 110, '珍珠奶茶', 50, '小琉球青草茶的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(230, 111, '辣味雞排', 75, '極品日式天婦羅的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(231, 111, '原味雞排', 69, '極品日式天婦羅的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(232, 112, '冬瓜檸檬', 53, '老牌檸檬汁的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(233, 112, '木瓜牛奶', 58, '老牌檸檬汁的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(234, 112, '烏龍綠', 38, '老牌檸檬汁的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(235, 113, '素丸湯', 48, '養生素水餃的招牌商品', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400'),
(236, 113, '素水餃', 50, '養生素水餃的招牌商品', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400'),
(237, 114, '綜合滷味', 108, '正宗滷雞腳的招牌商品', 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400'),
(238, 115, '冬瓜檸檬', 53, '正宗抹茶的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(239, 115, '青草茶', 41, '正宗抹茶的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(240, 115, '珍珠奶茶', 63, '正宗抹茶的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(241, 116, '炸甜不辣', 52, '香酥雞米花的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(242, 117, '養樂多綠', 53, '正宗蘆薈飲的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(243, 118, '素食便當', 86, '禪意素食滷味的招牌商品', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400'),
(244, 118, '素水餃', 40, '禪意素食滷味的招牌商品', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400'),
(245, 119, '臭豆腐', 61, '古早味米血糕的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(246, 120, '滷海帶', 17, '阿婆滷蛋的招牌商品', 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400'),
(247, 120, '麻辣燙', 76, '阿婆滷蛋的招牌商品', 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400'),
(248, 121, '麵線', 59, '古早味大腸包小腸的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(249, 121, '水煎包', 43, '古早味大腸包小腸的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(250, 121, '滷肉飯', 43, '古早味大腸包小腸的招牌商品', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400'),
(251, 122, '芋圓豆花', 51, '甜甜仙草的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(252, 122, '車輪餅', 22, '甜甜仙草的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(253, 122, '豆花', 47, '甜甜仙草的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(254, 123, '章魚燒', 78, '正宗泰式炒麵的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(255, 123, '印度咖哩飯', 105, '正宗泰式炒麵的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(256, 124, '烤透抽', 156, '現撈烤秋刀魚的招牌商品', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400'),
(257, 125, '烏龍綠', 47, '純手作蘆薈飲的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(258, 125, '木瓜牛奶', 68, '純手作蘆薈飲的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(259, 126, '烤花枝', 78, '直火烤魚下巴的招牌商品', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400'),
(260, 126, '炭烤雞腿', 92, '直火烤魚下巴的招牌商品', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400'),
(261, 126, '烤雞翅', 58, '直火烤魚下巴的招牌商品', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400'),
(262, 127, '章魚燒', 80, '河內日式可麗餅的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(263, 128, '冬瓜檸檬', 44, '在地芋香奶茶的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(264, 128, '青草茶', 37, '在地芋香奶茶的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(265, 129, '珍珠奶茶', 64, '老牌檸檬汁的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(266, 129, '紅茶', 39, '老牌檸檬汁的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(267, 129, '木瓜牛奶', 65, '老牌檸檬汁的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(268, 130, '排骨酥湯', 76, '阿嬤薑母鴨的招牌商品', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400'),
(269, 130, '蛤蜊湯', 87, '阿嬤薑母鴨的招牌商品', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400'),
(270, 131, '炭烤雞腿', 99, '夜市烤雞屁股的招牌商品', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400'),
(271, 131, '烤魷魚', 96, '夜市烤雞屁股的招牌商品', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400'),
(272, 131, '烤雞翅', 59, '夜市烤雞屁股的招牌商品', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400'),
(273, 132, '泰式炒河粉', 97, '東京墨西哥捲餅的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(274, 132, '章魚燒', 80, '東京墨西哥捲餅的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(275, 133, '雞米花', 67, '夜市炸雞腿的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(276, 133, '鹽酥雞', 88, '夜市炸雞腿的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(277, 134, '酸辣湯', 48, '冬日當歸鴨的招牌商品', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400'),
(278, 135, '素食便當', 77, '養生素食便當的招牌商品', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400'),
(279, 136, '印度咖哩飯', 117, '異國墨西哥捲餅的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(280, 136, '泰式炒河粉', 105, '異國墨西哥捲餅的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(281, 136, '章魚燒', 79, '異國墨西哥捲餅的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(282, 137, '素水餃', 50, '健康素食便當的招牌商品', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400'),
(283, 138, '烤透抽', 146, '基隆炸魷魚的招牌商品', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400'),
(284, 139, '四神湯', 60, '傳統當歸鴨的招牌商品', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400'),
(285, 140, '海鮮粥', 92, '澎湖烤秋刀魚的招牌商品', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400'),
(286, 140, '炸魷魚', 104, '澎湖烤秋刀魚的招牌商品', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400'),
(287, 141, '海鮮粥', 90, '澎湖直送炸魷魚的招牌商品', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400'),
(288, 141, '烤透抽', 151, '澎湖直送炸魷魚的招牌商品', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400'),
(289, 142, '印度咖哩飯', 108, '異國印度咖哩的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(290, 143, '炭烤雞腿', 99, '直火烤甜不辣的招牌商品', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400'),
(291, 143, '炭烤香腸', 41, '直火烤甜不辣的招牌商品', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400'),
(292, 144, '雞米花', 62, '招牌鹽酥雞的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(293, 145, '炸甜不辣', 49, '黃金薯條的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(294, 145, '雞米花', 70, '黃金薯條的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400'),
(295, 146, '烤透抽', 158, '新鮮生蠔的招牌商品', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400'),
(296, 147, '養樂多綠', 42, '古早味珍珠奶茶的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(297, 147, '烏龍綠', 38, '古早味珍珠奶茶的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(298, 147, '木瓜牛奶', 70, '古早味珍珠奶茶的招牌商品', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400'),
(299, 148, '越南春捲', 66, '正宗日式可麗餅的招牌商品', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'),
(300, 149, '車輪餅', 15, '手作泡芙的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(301, 149, '麻糬', 37, '手作泡芙的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(302, 149, '銅鑼燒', 55, '手作泡芙的招牌商品', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400'),
(303, 150, '雞米花', 62, '神級日式天婦羅的招牌商品', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400');

-- --------------------------------------------------------

--
-- 資料表結構 `Queue`
--

CREATE TABLE `Queue` (
  `queueId` int(11) NOT NULL,
  `stallId` int(11) NOT NULL,
  `userId` int(11) NOT NULL,
  `queueNumber` int(11) NOT NULL,
  `status` varchar(10) NOT NULL DEFAULT 'waiting',
  `createdAt` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- 傾印資料表的資料 `Queue`
--

INSERT INTO `Queue` (`queueId`, `stallId`, `userId`, `queueNumber`, `status`, `createdAt`) VALUES
(1, 149, 1, 1, 'cancelled', '2026-06-03 16:22:14');

-- --------------------------------------------------------

--
-- 資料表結構 `Stall`
--

CREATE TABLE `Stall` (
  `stallId` int(11) NOT NULL,
  `vendorId` int(11) NOT NULL,
  `stallName` varchar(30) NOT NULL,
  `category` varchar(20) NOT NULL,
  `description` varchar(200) DEFAULT NULL,
  `openTime` varchar(20) DEFAULT NULL,
  `imageUrl` varchar(255) DEFAULT NULL,
  `status` varchar(10) NOT NULL DEFAULT 'active',
  `mapZone` varchar(2) DEFAULT NULL,
  `mapPosition` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- 傾印資料表的資料 `Stall`
--

INSERT INTO `Stall` (`stallId`, `vendorId`, `stallName`, `category`, `description`, `openTime`, `imageUrl`, `status`, `mapZone`, `mapPosition`) VALUES
(1, 1, '大慶現炸雞排', '炸物', '使用每日新鮮雞肉，外酥內嫩，香氣四溢的人氣雞排攤位。', '17:00-23:00', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400', 'active', 'A', 1),
(2, 1, '老王手作飲料', '飲料', '使用台灣茶葉手搖製作，多種口味任你選擇。', '15:00-23:30', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400', 'active', 'A', 2),
(3, 2, '阿婆古早味臭豆腐', '小吃', '傳統古法製作的臭豆腐，搭配特製泡菜，香脆可口。', '17:30-22:30', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400', 'active', 'A', 3),
(4, 2, '夜市紅豆餅', '甜點', '現烤現賣的紅豆餅，內餡飽滿。', '16:00-22:00', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400', 'active', 'A', 4),
(5, 3, '阿伯炭火燒烤', '燒烤', '直火炭烤，香氣四溢，深夜小酌的好選擇。', '18:00-01:00', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400', 'active', 'A', 5),
(6, 9, '大慶雞翅', '炸物', '在地經營二十年，雞翅口感獨特。', '17:00-23:00', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400', 'active', 'A', 6),
(7, 10, '首爾泰式炒麵', '異國料理', '夜市人氣排隊名店，泰式炒麵經典不敗。', '17:30-23:30', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400', 'active', 'A', 7),
(8, 11, '阿姨冬瓜茶', '飲料', '在地經營二十年，冬瓜茶口感獨特。', '17:30-23:30', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400', 'active', 'A', 9),
(9, 12, '健康素食便當', '素食', '嚴選食材，素食便當是來大慶夜市必吃。', '16:00-22:00', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400', 'active', 'A', 10),
(10, 13, '法式雞蛋糕', '甜點', '老闆親手製作，每天現做雞蛋糕，保證新鮮。', '17:30-23:30', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400', 'active', 'A', 11),
(11, 14, '阿嬤四神湯', '湯品', '傳承三代的好味道，四神湯是這裡的招牌。', '16:00-22:00', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400', 'active', 'A', 12),
(12, 15, '老師傅烤牛排', '燒烤', '用料實在，料多味美的烤牛排，吃過都說讚。', '17:00-22:30', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400', 'active', 'A', 13),
(13, 16, '直火烤魷魚', '燒烤', '用料實在，料多味美的烤魷魚，吃過都說讚。', '15:00-23:00', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400', 'active', 'A', 14),
(14, 17, '老店香腸', '小吃', '嚴選食材，香腸是來大慶夜市必吃。', '16:00-22:00', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400', 'active', 'A', 15),
(15, 18, '深夜潤餅', '小吃', '傳承三代的好味道，潤餅是這裡的招牌。', '16:30-22:30', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400', 'active', 'A', 16),
(16, 19, '伊斯坦堡日式可麗餅', '異國料理', '嚴選食材，日式可麗餅是來大慶夜市必吃。', '15:00-23:00', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400', 'active', 'A', 17),
(17, 20, '溫暖排骨酥湯', '湯品', '傳承三代的好味道，排骨酥湯是這裡的招牌。', '15:00-23:00', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400', 'active', 'A', 18),
(18, 21, '正宗大腸包小腸', '小吃', '傳承三代的好味道，大腸包小腸是這裡的招牌。', '16:00-22:00', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400', 'active', 'A', 20),
(19, 22, '老師傅烤肉串', '燒烤', '傳承三代的好味道，烤肉串是這裡的招牌。', '15:00-23:00', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400', 'active', 'A', 21),
(20, 23, '新鮮海鮮串', '海鮮', '老闆親手製作，每天現做海鮮串，保證新鮮。', '16:30-22:30', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400', 'active', 'A', 22),
(21, 24, '清涼珍珠奶茶', '飲料', '在地經營二十年，珍珠奶茶口感獨特。', '16:00-22:00', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400', 'active', 'A', 23),
(22, 25, '老王鹽酥雞', '炸物', '夜市人氣排隊名店，鹽酥雞經典不敗。', '17:00-23:00', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400', 'active', 'A', 24),
(23, 26, '伊斯坦堡越南春捲', '異國料理', '用料實在，料多味美的越南春捲，吃過都說讚。', '17:00-23:00', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400', 'active', 'A', 25),
(24, 27, '正宗羊肉爐', '湯品', '嚴選食材，羊肉爐是來大慶夜市必吃。', '15:00-23:00', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400', 'active', 'A', 26),
(25, 28, '日式麻糬', '甜點', '用料實在，料多味美的麻糬，吃過都說讚。', '17:30-23:30', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400', 'active', 'A', 27),
(26, 29, '神級雞排', '炸物', '用料實在，料多味美的雞排，吃過都說讚。', '18:00-24:00', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400', 'active', 'A', 28),
(27, 30, '祖傳臭豆腐', '小吃', '夜市人氣排隊名店，臭豆腐經典不敗。', '18:00-24:00', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400', 'active', 'A', 29),
(28, 31, '可愛車輪餅', '甜點', '傳承三代的好味道，車輪餅是這裡的招牌。', '17:00-23:00', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400', 'active', 'A', 30),
(29, 32, '老牌米血糕', '小吃', '老闆親手製作，每天現做米血糕，保證新鮮。', '17:00-23:00', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400', 'active', 'A', 31),
(30, 33, '曼谷印度咖哩', '異國料理', '用料實在，料多味美的印度咖哩，吃過都說讚。', '17:30-23:30', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400', 'active', 'A', 32),
(31, 34, '台灣青草茶', '飲料', '在地經營二十年，青草茶口感獨特。', '16:30-22:30', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400', 'active', 'A', 34),
(32, 35, '深夜烤雞屁股', '燒烤', '在地經營二十年，烤雞屁股口感獨特。', '17:00-22:30', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400', 'active', 'A', 35),
(33, 36, '阿姨烏龍茶', '飲料', '夜市人氣排隊名店，烏龍茶經典不敗。', '16:00-22:00', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400', 'active', 'A', 36),
(34, 37, '法式麻糬', '甜點', '傳承三代的好味道，麻糬是這裡的招牌。', '15:00-23:00', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400', 'active', 'A', 37),
(35, 38, '傳統酸辣湯', '湯品', '在地經營二十年，酸辣湯口感獨特。', '15:00-23:00', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400', 'active', 'A', 38),
(36, 39, '深夜臭豆腐', '小吃', '用料實在，料多味美的臭豆腐，吃過都說讚。', '18:00-24:00', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400', 'active', 'A', 39),
(37, 40, '傳統麻油雞', '湯品', '嚴選食材，麻油雞是來大慶夜市必吃。', '17:00-23:00', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400', 'active', 'A', 40),
(38, 41, '古早味蚵嗲', '小吃', '嚴選食材，蚵嗲是來大慶夜市必吃。', '17:30-23:30', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400', 'active', 'A', 42),
(39, 42, '老牌水煎包', '小吃', '用料實在，料多味美的水煎包，吃過都說讚。', '16:30-22:30', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400', 'active', 'A', 43),
(40, 43, '神級炸地瓜', '炸物', '傳承三代的好味道，炸地瓜是這裡的招牌。', '17:00-22:30', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400', 'active', 'A', 44),
(41, 44, '老王炸甜不辣', '炸物', '傳承三代的好味道，炸甜不辣是這裡的招牌。', '17:00-23:00', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400', 'active', 'A', 45),
(42, 45, '夜市滷豆乾', '滷味', '傳承三代的好味道，滷豆乾是這裡的招牌。', '16:00-22:00', 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400', 'active', 'A', 46),
(43, 46, '曼谷韓式炸雞', '異國料理', '嚴選食材，韓式炸雞是來大慶夜市必吃。', '18:00-24:00', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400', 'active', 'A', 47),
(44, 47, '招牌滷牛筋', '滷味', '夜市人氣排隊名店，滷牛筋經典不敗。', '18:00-24:00', 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400', 'active', 'A', 48),
(45, 48, '產地直送蛤蜊', '海鮮', '嚴選食材，蛤蜊是來大慶夜市必吃。', '16:30-22:30', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400', 'active', 'A', 49),
(46, 49, '老師傅烤甜不辣', '燒烤', '傳承三代的好味道，烤甜不辣是這裡的招牌。', '16:30-22:30', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400', 'active', 'A', 50),
(47, 50, '東京土耳其沙威瑪', '異國料理', '用料實在，料多味美的土耳其沙威瑪，吃過都說讚。', '15:00-23:00', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400', 'active', 'A', 51),
(48, 51, '阿婆可樂餅', '炸物', '老闆親手製作，每天現做可樂餅，保證新鮮。', '15:00-23:00', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400', 'active', 'A', 53),
(49, 52, '產地直送炸蝦', '海鮮', '夜市人氣排隊名店，炸蝦經典不敗。', '17:00-22:30', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400', 'active', 'A', 54),
(50, 53, '法式仙草', '甜點', '用料實在，料多味美的仙草，吃過都說讚。', '16:30-22:30', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400', 'active', 'A', 55),
(51, 54, '甜甜愛玉冰', '甜點', '老闆親手製作，每天現做愛玉冰，保證新鮮。', '18:00-24:00', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400', 'active', 'B', 1),
(52, 55, '古早味滷豬耳朵', '滷味', '老闆親手製作，每天現做滷豬耳朵，保證新鮮。', '18:00-24:00', 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400', 'active', 'B', 2),
(53, 56, '古早味滷牛筋', '滷味', '在地經營二十年，滷牛筋口感獨特。', '16:30-22:30', 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400', 'active', 'B', 3),
(54, 57, '招牌炸杏鮑菇', '炸物', '老闆親手製作，每天現做炸杏鮑菇，保證新鮮。', '16:30-22:30', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400', 'active', 'B', 4),
(55, 58, '阿嬤肉圓', '小吃', '夜市人氣排隊名店，肉圓經典不敗。', '16:30-22:30', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400', 'active', 'B', 6),
(56, 59, '正宗麻辣燙', '滷味', '傳承三代的好味道，麻辣燙是這裡的招牌。', '17:30-23:30', 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400', 'active', 'B', 7),
(57, 60, '大慶可樂餅', '炸物', '在地經營二十年，可樂餅口感獨特。', '16:30-22:30', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400', 'active', 'B', 8),
(58, 61, '清涼青草茶', '飲料', '用料實在，料多味美的青草茶，吃過都說讚。', '16:00-22:00', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400', 'active', 'B', 9),
(59, 62, '正宗印度咖哩', '異國料理', '老闆親手製作，每天現做印度咖哩，保證新鮮。', '15:00-23:00', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400', 'active', 'B', 10),
(60, 63, '古早味蘆薈飲', '飲料', '在地經營二十年，蘆薈飲口感獨特。', '17:00-22:30', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400', 'active', 'B', 11),
(61, 64, '溫暖魚丸湯', '湯品', '老闆親手製作，每天現做魚丸湯，保證新鮮。', '17:00-23:00', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400', 'active', 'B', 12),
(62, 65, '深夜豬血糕', '小吃', '老闆親手製作，每天現做豬血糕，保證新鮮。', '18:00-24:00', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400', 'active', 'B', 13),
(63, 66, '甜甜豆花', '甜點', '在地經營二十年，豆花口感獨特。', '16:00-22:00', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400', 'active', 'B', 14),
(64, 67, '基隆海鮮粥', '海鮮', '在地經營二十年，海鮮粥口感獨特。', '15:00-23:00', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400', 'active', 'B', 15),
(65, 68, '手作芋圓', '甜點', '嚴選食材，芋圓是來大慶夜市必吃。', '18:00-24:00', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400', 'active', 'B', 16),
(66, 69, '手作銅鑼燒', '甜點', '在地經營二十年，銅鑼燒口感獨特。', '17:30-23:30', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400', 'active', 'B', 17),
(67, 70, '蓮花素麵', '素食', '夜市人氣排隊名店，素麵經典不敗。', '16:30-22:30', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400', 'active', 'B', 18),
(68, 71, '在地抹茶', '飲料', '嚴選食材，抹茶是來大慶夜市必吃。', '18:00-24:00', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400', 'active', 'B', 19),
(69, 72, '法式冰淇淋', '甜點', '傳承三代的好味道，冰淇淋是這裡的招牌。', '15:00-23:00', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400', 'active', 'B', 20),
(70, 73, '澎湖生蠔', '海鮮', '老闆親手製作，每天現做生蠔，保證新鮮。', '18:00-24:00', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400', 'active', 'B', 21),
(71, 74, '阿姨冬瓜茶', '飲料', '嚴選食材，冬瓜茶是來大慶夜市必吃。', '15:00-23:00', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400', 'active', 'B', 23),
(72, 75, '首爾韓式炸雞', '異國料理', '老闆親手製作，每天現做韓式炸雞，保證新鮮。', '16:00-22:00', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400', 'active', 'B', 24),
(73, 76, '河內印度咖哩', '異國料理', '在地經營二十年，印度咖哩口感獨特。', '15:00-23:00', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400', 'active', 'B', 25),
(74, 77, '直火烤雞翅', '燒烤', '傳承三代的好味道，烤雞翅是這裡的招牌。', '16:30-22:30', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400', 'active', 'B', 26),
(75, 78, '伊斯坦堡印度咖哩', '異國料理', '嚴選食材，印度咖哩是來大慶夜市必吃。', '17:30-23:30', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400', 'active', 'B', 27),
(76, 79, '在地珍珠奶茶', '飲料', '傳承三代的好味道，珍珠奶茶是這裡的招牌。', '17:00-23:00', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400', 'active', 'B', 28),
(77, 80, '首爾韓式年糕', '異國料理', '嚴選食材，韓式年糕是來大慶夜市必吃。', '18:00-24:00', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400', 'active', 'B', 29),
(78, 81, '台灣養樂多', '飲料', '在地經營二十年，養樂多口感獨特。', '17:30-23:30', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400', 'active', 'B', 31),
(79, 82, '正宗印度咖哩', '異國料理', '老闆親手製作，每天現做印度咖哩，保證新鮮。', '16:00-22:00', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400', 'active', 'B', 32),
(80, 83, '東港烤秋刀魚', '海鮮', '傳承三代的好味道，烤秋刀魚是這裡的招牌。', '17:00-22:30', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400', 'active', 'B', 33),
(81, 84, '東港烤秋刀魚', '海鮮', '傳承三代的好味道，烤秋刀魚是這裡的招牌。', '17:30-23:30', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400', 'active', 'B', 34),
(82, 85, '素食素食便當', '素食', '夜市人氣排隊名店，素食便當經典不敗。', '16:00-22:00', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400', 'active', 'B', 35),
(83, 86, '淨心素丸湯', '素食', '傳承三代的好味道，素丸湯是這裡的招牌。', '17:00-23:00', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400', 'active', 'B', 36),
(84, 87, '清涼蘆薈飲', '飲料', '嚴選食材，蘆薈飲是來大慶夜市必吃。', '17:00-22:30', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400', 'active', 'B', 37),
(85, 88, '養生素丸湯', '素食', '老闆親手製作，每天現做素丸湯，保證新鮮。', '16:30-22:30', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400', 'active', 'B', 38),
(86, 89, '古早味抹茶', '飲料', '夜市人氣排隊名店，抹茶經典不敗。', '17:00-22:30', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400', 'active', 'B', 39),
(87, 90, '伊斯坦堡日式章魚燒', '異國料理', '夜市人氣排隊名店，日式章魚燒經典不敗。', '17:30-23:30', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400', 'active', 'B', 40),
(88, 91, '河內越南春捲', '異國料理', '嚴選食材，越南春捲是來大慶夜市必吃。', '18:00-24:00', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400', 'active', 'B', 41),
(89, 92, '禪意素麵', '素食', '傳承三代的好味道，素麵是這裡的招牌。', '16:00-22:00', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400', 'active', 'B', 42),
(90, 93, '老牌潤餅', '小吃', '嚴選食材，潤餅是來大慶夜市必吃。', '18:00-24:00', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400', 'active', 'B', 43),
(91, 94, '健康蔬食小吃', '素食', '用料實在，料多味美的蔬食小吃，吃過都說讚。', '15:00-23:00', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400', 'active', 'B', 45),
(92, 95, '小琉球綠茶', '飲料', '夜市人氣排隊名店，綠茶經典不敗。', '17:00-22:30', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400', 'active', 'B', 46),
(93, 96, '正宗酸辣湯', '湯品', '在地經營二十年，酸辣湯口感獨特。', '15:00-23:00', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400', 'active', 'B', 47),
(94, 97, '純手作楊枝甘露', '飲料', '用料實在，料多味美的楊枝甘露，吃過都說讚。', '16:30-22:30', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400', 'active', 'B', 48),
(95, 98, '極品雞米花', '炸物', '老闆親手製作，每天現做雞米花，保證新鮮。', '17:30-23:30', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400', 'active', 'B', 49),
(96, 99, '手作蔥抓餅', '甜點', '老闆親手製作，每天現做蔥抓餅，保證新鮮。', '16:00-22:00', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400', 'active', 'B', 51),
(97, 100, '正宗滷味', '滷味', '在地經營二十年，滷味口感獨特。', '15:00-23:00', 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400', 'active', 'B', 52),
(98, 101, '法式蘋果派', '甜點', '嚴選食材，蘋果派是來大慶夜市必吃。', '15:00-23:00', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400', 'active', 'B', 53),
(99, 102, '師傅炸豆腐', '炸物', '夜市人氣排隊名店，炸豆腐經典不敗。', '15:00-23:00', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400', 'active', 'B', 54),
(100, 103, '禪意素丸湯', '素食', '夜市人氣排隊名店，素丸湯經典不敗。', '15:00-23:00', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400', 'active', 'B', 55),
(101, 104, '手作蔥抓餅', '甜點', '老闆親手製作，每天現做蔥抓餅，保證新鮮。', '17:00-23:00', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400', 'active', 'C', 1),
(102, 105, '阿伯烤牛排', '燒烤', '老闆親手製作，每天現做烤牛排，保證新鮮。', '17:00-23:00', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400', 'active', 'C', 2),
(103, 106, '老牌關東煮', '滷味', '老闆親手製作，每天現做關東煮，保證新鮮。', '17:00-23:00', 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400', 'active', 'C', 3),
(104, 107, '阿婆滷海帶', '滷味', '嚴選食材，滷海帶是來大慶夜市必吃。', '15:00-23:00', 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400', 'active', 'C', 4),
(105, 108, '新鮮烤秋刀魚', '海鮮', '用料實在，料多味美的烤秋刀魚，吃過都說讚。', '18:00-24:00', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400', 'active', 'C', 5),
(106, 109, '養生素麵', '素食', '用料實在，料多味美的素麵，吃過都說讚。', '17:00-23:00', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400', 'active', 'C', 6),
(107, 110, '黃金可樂餅', '炸物', '用料實在，料多味美的可樂餅，吃過都說讚。', '17:00-23:00', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400', 'active', 'C', 7),
(108, 111, '正宗印度咖哩', '異國料理', '夜市人氣排隊名店，印度咖哩經典不敗。', '17:00-22:30', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400', 'active', 'C', 8),
(109, 112, '阿婆蔥油餅', '小吃', '傳承三代的好味道，蔥油餅是這裡的招牌。', '16:30-22:30', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400', 'active', 'C', 9),
(110, 113, '小琉球青草茶', '飲料', '傳承三代的好味道，青草茶是這裡的招牌。', '18:00-24:00', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400', 'active', 'C', 10),
(111, 114, '極品日式天婦羅', '炸物', '老闆親手製作，每天現做日式天婦羅，保證新鮮。', '15:00-23:00', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400', 'active', 'C', 11),
(112, 115, '老牌檸檬汁', '飲料', '老闆親手製作，每天現做檸檬汁，保證新鮮。', '16:00-22:00', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400', 'active', 'C', 13),
(113, 116, '養生素水餃', '素食', '老闆親手製作，每天現做素水餃，保證新鮮。', '17:30-23:30', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400', 'active', 'C', 14),
(114, 117, '正宗滷雞腳', '滷味', '傳承三代的好味道，滷雞腳是這裡的招牌。', '17:00-23:00', 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400', 'active', 'C', 15),
(115, 118, '正宗抹茶', '飲料', '在地經營二十年，抹茶口感獨特。', '16:00-22:00', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400', 'active', 'C', 16),
(116, 119, '香酥雞米花', '炸物', '在地經營二十年，雞米花口感獨特。', '16:30-22:30', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400', 'active', 'C', 17),
(117, 120, '正宗蘆薈飲', '飲料', '夜市人氣排隊名店，蘆薈飲經典不敗。', '16:00-22:00', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400', 'active', 'C', 19),
(118, 121, '禪意素食滷味', '素食', '傳承三代的好味道，素食滷味是這裡的招牌。', '16:30-22:30', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400', 'active', 'C', 20),
(119, 122, '古早味米血糕', '小吃', '嚴選食材，米血糕是來大慶夜市必吃。', '15:00-23:00', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400', 'active', 'C', 21),
(120, 123, '阿婆滷蛋', '滷味', '夜市人氣排隊名店，滷蛋經典不敗。', '15:00-23:00', 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400', 'active', 'C', 22),
(121, 124, '古早味大腸包小腸', '小吃', '夜市人氣排隊名店，大腸包小腸經典不敗。', '18:00-24:00', 'https://images.unsplash.com/photo-1548940740-204726a19be3?w=400', 'active', 'C', 23),
(122, 125, '甜甜仙草', '甜點', '嚴選食材，仙草是來大慶夜市必吃。', '15:00-23:00', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400', 'active', 'C', 24),
(123, 126, '正宗泰式炒麵', '異國料理', '用料實在，料多味美的泰式炒麵，吃過都說讚。', '17:00-22:30', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400', 'active', 'C', 25),
(124, 127, '現撈烤秋刀魚', '海鮮', '在地經營二十年，烤秋刀魚口感獨特。', '15:00-23:00', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400', 'active', 'C', 26),
(125, 128, '純手作蘆薈飲', '飲料', '老闆親手製作，每天現做蘆薈飲，保證新鮮。', '17:00-23:00', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400', 'active', 'C', 28),
(126, 129, '直火烤魚下巴', '燒烤', '在地經營二十年，烤魚下巴口感獨特。', '18:00-24:00', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400', 'active', 'C', 29),
(127, 130, '河內日式可麗餅', '異國料理', '嚴選食材，日式可麗餅是來大慶夜市必吃。', '17:30-23:30', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400', 'active', 'C', 30),
(128, 131, '在地芋香奶茶', '飲料', '用料實在，料多味美的芋香奶茶，吃過都說讚。', '17:00-22:30', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400', 'active', 'C', 31),
(129, 132, '老牌檸檬汁', '飲料', '用料實在，料多味美的檸檬汁，吃過都說讚。', '17:00-22:30', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400', 'active', 'C', 32),
(130, 133, '阿嬤薑母鴨', '湯品', '嚴選食材，薑母鴨是來大慶夜市必吃。', '17:30-23:30', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400', 'active', 'C', 33),
(131, 134, '夜市烤雞屁股', '燒烤', '夜市人氣排隊名店，烤雞屁股經典不敗。', '17:00-23:00', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400', 'active', 'C', 34),
(132, 135, '東京墨西哥捲餅', '異國料理', '用料實在，料多味美的墨西哥捲餅，吃過都說讚。', '17:00-23:00', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400', 'active', 'C', 35),
(133, 136, '夜市炸雞腿', '炸物', '在地經營二十年，炸雞腿口感獨特。', '16:30-22:30', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400', 'active', 'C', 36),
(134, 137, '冬日當歸鴨', '湯品', '嚴選食材，當歸鴨是來大慶夜市必吃。', '17:30-23:30', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400', 'active', 'C', 37),
(135, 138, '養生素食便當', '素食', '在地經營二十年，素食便當口感獨特。', '17:00-22:30', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400', 'active', 'C', 38),
(136, 139, '異國墨西哥捲餅', '異國料理', '老闆親手製作，每天現做墨西哥捲餅，保證新鮮。', '16:30-22:30', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400', 'active', 'C', 40),
(137, 140, '健康素食便當', '素食', '夜市人氣排隊名店，素食便當經典不敗。', '17:30-23:30', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400', 'active', 'C', 41),
(138, 141, '基隆炸魷魚', '海鮮', '夜市人氣排隊名店，炸魷魚經典不敗。', '17:00-22:30', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400', 'active', 'C', 42),
(139, 142, '傳統當歸鴨', '湯品', '用料實在，料多味美的當歸鴨，吃過都說讚。', '16:30-22:30', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400', 'active', 'C', 43),
(140, 143, '澎湖烤秋刀魚', '海鮮', '老闆親手製作，每天現做烤秋刀魚，保證新鮮。', '16:00-22:00', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400', 'active', 'C', 44),
(141, 144, '澎湖直送炸魷魚', '海鮮', '老闆親手製作，每天現做炸魷魚，保證新鮮。', '18:00-24:00', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400', 'active', 'C', 45),
(142, 145, '異國印度咖哩', '異國料理', '夜市人氣排隊名店，印度咖哩經典不敗。', '16:00-22:00', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400', 'active', 'C', 46),
(143, 146, '直火烤甜不辣', '燒烤', '在地經營二十年，烤甜不辣口感獨特。', '16:30-22:30', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400', 'active', 'C', 47),
(144, 147, '招牌鹽酥雞', '炸物', '用料實在，料多味美的鹽酥雞，吃過都說讚。', '18:00-24:00', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400', 'active', 'C', 48),
(145, 148, '黃金薯條', '炸物', '用料實在，料多味美的薯條，吃過都說讚。', '17:00-23:00', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400', 'active', 'C', 49),
(146, 149, '新鮮生蠔', '海鮮', '用料實在，料多味美的生蠔，吃過都說讚。', '17:00-22:30', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400', 'active', 'C', 50),
(147, 150, '古早味珍珠奶茶', '飲料', '用料實在，料多味美的珍珠奶茶，吃過都說讚。', '18:00-24:00', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400', 'active', 'C', 51),
(148, 151, '正宗日式可麗餅', '異國料理', '夜市人氣排隊名店，日式可麗餅經典不敗。', '18:00-24:00', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400', 'active', 'C', 52),
(149, 152, '手作泡芙', '甜點', '傳承三代的好味道，泡芙是這裡的招牌。', '16:00-22:00', 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400', 'active', 'C', 54),
(150, 153, '神級日式天婦羅', '炸物', '夜市人氣排隊名店，日式天婦羅經典不敗。', '17:00-22:30', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400', 'active', 'C', 55);

-- --------------------------------------------------------

--
-- 資料表結構 `User`
--

CREATE TABLE `User` (
  `userId` int(11) NOT NULL,
  `userName` varchar(20) NOT NULL,
  `userEmail` varchar(100) NOT NULL,
  `userPassword` varchar(255) NOT NULL,
  `userRole` varchar(10) NOT NULL DEFAULT 'user'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- 傾印資料表的資料 `User`
--

INSERT INTO `User` (`userId`, `userName`, `userEmail`, `userPassword`, `userRole`) VALUES
(1, '小明', 'user@test.com', 'user123', 'user'),
(2, '小美', 'wang@test.com', 'user123', 'user'),
(3, '阿志', 'chen@test.com', 'user123', 'user'),
(4, '小華', 'lin@test.com', 'user123', 'user'),
(5, '阿芳', 'huang@test.com', 'user123', 'user');

-- --------------------------------------------------------

--
-- 資料表結構 `Vendor`
--

CREATE TABLE `Vendor` (
  `vendorId` int(11) NOT NULL,
  `vendorName` varchar(20) NOT NULL,
  `vendorPhone` varchar(50) DEFAULT NULL,
  `vendorStatus` varchar(50) NOT NULL DEFAULT 'pending',
  `vendorEmail` varchar(100) DEFAULT NULL,
  `vendorPassword` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- 傾印資料表的資料 `Vendor`
--

INSERT INTO `Vendor` (`vendorId`, `vendorName`, `vendorPhone`, `vendorStatus`, `vendorEmail`, `vendorPassword`) VALUES
(1, '陳老闆', '0912345678', 'active', 'vendor1@test.com', 'vendor123'),
(2, '林老闆', '0987654321', 'active', 'vendor2@test.com', 'vendor123'),
(3, '張師傅', '0911223344', 'active', 'vendor3@test.com', 'vendor123'),
(4, '王老闆娘', '0922334455', 'pending', 'vendor4@test.com', 'vendor123'),
(5, '李阿姨', '0933445566', 'pending', 'vendor5@test.com', 'vendor123'),
(6, '黃老闆', '0944556677', 'active', 'vendor6@test.com', 'vendor123'),
(7, '吳師傅', '0955667788', 'active', 'vendor7@test.com', 'vendor123'),
(8, '蔡老闆娘', '0966778899', 'rejected', 'vendor8@test.com', 'vendor123'),
(9, '郭老闆娘', '0977827638', 'active', 'vendor9@test.com', 'vendor123'),
(10, '許阿嬤', '0966722344', 'active', 'vendor10@test.com', 'vendor123'),
(11, '吳師傅', '0956164955', 'active', 'vendor11@test.com', 'vendor123'),
(12, '黃阿姨', '0949349722', 'active', 'vendor12@test.com', 'vendor123'),
(13, '洪頭家', '0923556182', 'active', 'vendor13@test.com', 'vendor123'),
(14, '宋阿嬤', '0996977837', 'active', 'vendor14@test.com', 'vendor123'),
(15, '羅頭家', '0917507864', 'active', 'vendor15@test.com', 'vendor123'),
(16, '丁阿嬤', '0952235350', 'active', 'vendor16@test.com', 'vendor123'),
(17, '紀阿姨', '0945264581', 'active', 'vendor17@test.com', 'vendor123'),
(18, '黃頭家', '0916323852', 'active', 'vendor18@test.com', 'vendor123'),
(19, '徐阿姨', '0911540956', 'active', 'vendor19@test.com', 'vendor123'),
(20, '葉老闆娘', '0970897765', 'active', 'vendor20@test.com', 'vendor123'),
(21, '許阿姨', '0981182864', 'active', 'vendor21@test.com', 'vendor123'),
(22, '邱阿姨', '0920570592', 'active', 'vendor22@test.com', 'vendor123'),
(23, '徐阿姨', '0991415657', 'active', 'vendor23@test.com', 'vendor123'),
(24, '張師傅', '0912823170', 'active', 'vendor24@test.com', 'vendor123'),
(25, '洪老闆', '0914216175', 'active', 'vendor25@test.com', 'vendor123'),
(26, '柯頭家', '0964634663', 'active', 'vendor26@test.com', 'vendor123'),
(27, '彭頭家', '0917270733', 'active', 'vendor27@test.com', 'vendor123'),
(28, '呂老闆娘', '0966623995', 'active', 'vendor28@test.com', 'vendor123'),
(29, '黃頭家', '0941726318', 'active', 'vendor29@test.com', 'vendor123'),
(30, '魏師傅', '0971070189', 'active', 'vendor30@test.com', 'vendor123'),
(31, '游老闆', '0952091325', 'active', 'vendor31@test.com', 'vendor123'),
(32, '張阿嬤', '0941568532', 'active', 'vendor32@test.com', 'vendor123'),
(33, '郭阿嬤', '0952169044', 'active', 'vendor33@test.com', 'vendor123'),
(34, '丁老闆', '0919832887', 'active', 'vendor34@test.com', 'vendor123'),
(35, '游阿嬤', '0950603163', 'active', 'vendor35@test.com', 'vendor123'),
(36, '紀老闆娘', '0946553958', 'active', 'vendor36@test.com', 'vendor123'),
(37, '梁師傅', '0916818112', 'active', 'vendor37@test.com', 'vendor123'),
(38, '徐老闆娘', '0969302158', 'active', 'vendor38@test.com', 'vendor123'),
(39, '蘇阿姨', '0984158663', 'active', 'vendor39@test.com', 'vendor123'),
(40, '簡老闆娘', '0943491314', 'active', 'vendor40@test.com', 'vendor123'),
(41, '盧老闆', '0934073380', 'active', 'vendor41@test.com', 'vendor123'),
(42, '王頭家', '0973174945', 'active', 'vendor42@test.com', 'vendor123'),
(43, '余師傅', '0947393469', 'active', 'vendor43@test.com', 'vendor123'),
(44, '鄭阿姨', '0945630292', 'active', 'vendor44@test.com', 'vendor123'),
(45, '徐老闆', '0968526649', 'active', 'vendor45@test.com', 'vendor123'),
(46, '高阿姨', '0951511484', 'active', 'vendor46@test.com', 'vendor123'),
(47, '鄭阿姨', '0986384014', 'active', 'vendor47@test.com', 'vendor123'),
(48, '郭阿姨', '0973509974', 'active', 'vendor48@test.com', 'vendor123'),
(49, '謝老闆娘', '0913278320', 'active', 'vendor49@test.com', 'vendor123'),
(50, '梁阿伯', '0942747037', 'active', 'vendor50@test.com', 'vendor123'),
(51, '劉阿伯', '0927896471', 'active', 'vendor51@test.com', 'vendor123'),
(52, '邱頭家', '0995585469', 'active', 'vendor52@test.com', 'vendor123'),
(53, '羅阿姨', '0920814950', 'active', 'vendor53@test.com', 'vendor123'),
(54, '盧師傅', '0982828034', 'active', 'vendor54@test.com', 'vendor123'),
(55, '林頭家', '0987267850', 'active', 'vendor55@test.com', 'vendor123'),
(56, '游阿嬤', '0983300637', 'active', 'vendor56@test.com', 'vendor123'),
(57, '余阿嬤', '0932151928', 'active', 'vendor57@test.com', 'vendor123'),
(58, '李師傅', '0960882459', 'active', 'vendor58@test.com', 'vendor123'),
(59, '柯老闆', '0982399599', 'active', 'vendor59@test.com', 'vendor123'),
(60, '謝頭家', '0912735359', 'active', 'vendor60@test.com', 'vendor123'),
(61, '徐頭家', '0959512272', 'active', 'vendor61@test.com', 'vendor123'),
(62, '丁阿嬤', '0960372847', 'active', 'vendor62@test.com', 'vendor123'),
(63, '范頭家', '0926247735', 'active', 'vendor63@test.com', 'vendor123'),
(64, '潘老闆', '0966379329', 'active', 'vendor64@test.com', 'vendor123'),
(65, '宋阿姨', '0982232344', 'active', 'vendor65@test.com', 'vendor123'),
(66, '呂老闆娘', '0972372114', 'active', 'vendor66@test.com', 'vendor123'),
(67, '徐師傅', '0947535126', 'active', 'vendor67@test.com', 'vendor123'),
(68, '紀頭家', '0942255732', 'active', 'vendor68@test.com', 'vendor123'),
(69, '邱師傅', '0999115205', 'active', 'vendor69@test.com', 'vendor123'),
(70, '彭師傅', '0951154241', 'active', 'vendor70@test.com', 'vendor123'),
(71, '鄭老闆娘', '0939042654', 'active', 'vendor71@test.com', 'vendor123'),
(72, '蘇老闆娘', '0950569669', 'active', 'vendor72@test.com', 'vendor123'),
(73, '丁師傅', '0973001391', 'active', 'vendor73@test.com', 'vendor123'),
(74, '梁老闆', '0987446468', 'active', 'vendor74@test.com', 'vendor123'),
(75, '邱老闆', '0984903294', 'active', 'vendor75@test.com', 'vendor123'),
(76, '丁阿姨', '0918083974', 'active', 'vendor76@test.com', 'vendor123'),
(77, '邱老闆娘', '0984087145', 'active', 'vendor77@test.com', 'vendor123'),
(78, '王老闆娘', '0948668783', 'active', 'vendor78@test.com', 'vendor123'),
(79, '楊師傅', '0929090631', 'active', 'vendor79@test.com', 'vendor123'),
(80, '劉阿伯', '0950814428', 'active', 'vendor80@test.com', 'vendor123'),
(81, '葉阿嬤', '0953261270', 'active', 'vendor81@test.com', 'vendor123'),
(82, '丁老闆', '0933513701', 'active', 'vendor82@test.com', 'vendor123'),
(83, '潘師傅', '0999943797', 'active', 'vendor83@test.com', 'vendor123'),
(84, '紀老闆', '0971045700', 'active', 'vendor84@test.com', 'vendor123'),
(85, '李老闆娘', '0979583757', 'active', 'vendor85@test.com', 'vendor123'),
(86, '呂阿嬤', '0975056916', 'active', 'vendor86@test.com', 'vendor123'),
(87, '劉阿伯', '0925766039', 'active', 'vendor87@test.com', 'vendor123'),
(88, '盧頭家', '0974759996', 'active', 'vendor88@test.com', 'vendor123'),
(89, '盧師傅', '0978147397', 'active', 'vendor89@test.com', 'vendor123'),
(90, '呂阿姨', '0975007200', 'active', 'vendor90@test.com', 'vendor123'),
(91, '盧老闆', '0952704903', 'active', 'vendor91@test.com', 'vendor123'),
(92, '吳頭家', '0969096899', 'active', 'vendor92@test.com', 'vendor123'),
(93, '徐師傅', '0993652460', 'active', 'vendor93@test.com', 'vendor123'),
(94, '邱阿嬤', '0948571356', 'active', 'vendor94@test.com', 'vendor123'),
(95, '高老闆', '0916172803', 'active', 'vendor95@test.com', 'vendor123'),
(96, '邱阿姨', '0965304649', 'active', 'vendor96@test.com', 'vendor123'),
(97, '邱阿伯', '0988270025', 'active', 'vendor97@test.com', 'vendor123'),
(98, '游老闆娘', '0919913576', 'active', 'vendor98@test.com', 'vendor123'),
(99, '柯老闆', '0941837210', 'active', 'vendor99@test.com', 'vendor123'),
(100, '丁頭家', '0916582607', 'active', 'vendor100@test.com', 'vendor123'),
(101, '蔡阿嬤', '0923041121', 'active', 'vendor101@test.com', 'vendor123'),
(102, '蔡老闆', '0949609054', 'active', 'vendor102@test.com', 'vendor123'),
(103, '許師傅', '0974672520', 'active', 'vendor103@test.com', 'vendor123'),
(104, '紀師傅', '0922120246', 'active', 'vendor104@test.com', 'vendor123'),
(105, '蘇老闆', '0941383044', 'active', 'vendor105@test.com', 'vendor123'),
(106, '王老闆', '0950851122', 'active', 'vendor106@test.com', 'vendor123'),
(107, '游阿伯', '0988831486', 'active', 'vendor107@test.com', 'vendor123'),
(108, '宋老闆', '0959731689', 'active', 'vendor108@test.com', 'vendor123'),
(109, '李阿伯', '0947028180', 'active', 'vendor109@test.com', 'vendor123'),
(110, '蔡頭家', '0985776373', 'active', 'vendor110@test.com', 'vendor123'),
(111, '楊老闆娘', '0982506491', 'active', 'vendor111@test.com', 'vendor123'),
(112, '邱阿姨', '0953455870', 'active', 'vendor112@test.com', 'vendor123'),
(113, '蘇阿姨', '0989680504', 'active', 'vendor113@test.com', 'vendor123'),
(114, '葉阿嬤', '0924490391', 'active', 'vendor114@test.com', 'vendor123'),
(115, '夏阿姨', '0953645651', 'active', 'vendor115@test.com', 'vendor123'),
(116, '葉阿伯', '0940667888', 'active', 'vendor116@test.com', 'vendor123'),
(117, '蘇老闆娘', '0973655158', 'active', 'vendor117@test.com', 'vendor123'),
(118, '蔡阿姨', '0918050510', 'active', 'vendor118@test.com', 'vendor123'),
(119, '簡老闆', '0987566910', 'active', 'vendor119@test.com', 'vendor123'),
(120, '紀師傅', '0925419645', 'active', 'vendor120@test.com', 'vendor123'),
(121, '范阿嬤', '0945896226', 'active', 'vendor121@test.com', 'vendor123'),
(122, '余老闆', '0929042093', 'active', 'vendor122@test.com', 'vendor123'),
(123, '潘老闆娘', '0959667685', 'active', 'vendor123@test.com', 'vendor123'),
(124, '李阿嬤', '0920949687', 'active', 'vendor124@test.com', 'vendor123'),
(125, '葉老闆', '0948016697', 'active', 'vendor125@test.com', 'vendor123'),
(126, '郭師傅', '0938351344', 'active', 'vendor126@test.com', 'vendor123'),
(127, '鄭老闆娘', '0961030579', 'active', 'vendor127@test.com', 'vendor123'),
(128, '王阿伯', '0912515446', 'active', 'vendor128@test.com', 'vendor123'),
(129, '林師傅', '0933068427', 'active', 'vendor129@test.com', 'vendor123'),
(130, '黃阿伯', '0951644346', 'active', 'vendor130@test.com', 'vendor123'),
(131, '劉阿姨', '0978444607', 'active', 'vendor131@test.com', 'vendor123'),
(132, '謝老闆娘', '0990852623', 'active', 'vendor132@test.com', 'vendor123'),
(133, '張阿伯', '0969352161', 'active', 'vendor133@test.com', 'vendor123'),
(134, '王老闆', '0959491122', 'active', 'vendor134@test.com', 'vendor123'),
(135, '范阿伯', '0977292380', 'active', 'vendor135@test.com', 'vendor123'),
(136, '呂阿姨', '0980162053', 'active', 'vendor136@test.com', 'vendor123'),
(137, '李頭家', '0994676162', 'active', 'vendor137@test.com', 'vendor123'),
(138, '何師傅', '0998122539', 'active', 'vendor138@test.com', 'vendor123'),
(139, '高阿嬤', '0998870276', 'active', 'vendor139@test.com', 'vendor123'),
(140, '杜師傅', '0912446861', 'active', 'vendor140@test.com', 'vendor123'),
(141, '蔡老闆娘', '0920356922', 'active', 'vendor141@test.com', 'vendor123'),
(142, '蔡阿姨', '0960562485', 'active', 'vendor142@test.com', 'vendor123'),
(143, '蘇阿嬤', '0941880763', 'active', 'vendor143@test.com', 'vendor123'),
(144, '蘇阿嬤', '0986560394', 'active', 'vendor144@test.com', 'vendor123'),
(145, '李阿嬤', '0974503785', 'active', 'vendor145@test.com', 'vendor123'),
(146, '許師傅', '0970306604', 'active', 'vendor146@test.com', 'vendor123'),
(147, '余阿姨', '0960192261', 'active', 'vendor147@test.com', 'vendor123'),
(148, '潘頭家', '0929602406', 'active', 'vendor148@test.com', 'vendor123'),
(149, '黃老闆', '0944349528', 'active', 'vendor149@test.com', 'vendor123'),
(150, '高老闆', '0916408822', 'active', 'vendor150@test.com', 'vendor123'),
(151, '丁老闆娘', '0929270557', 'active', 'vendor151@test.com', 'vendor123'),
(152, '黃阿姨', '0958399417', 'active', 'vendor152@test.com', 'vendor123'),
(153, '蘇師傅', '0912179995', 'active', 'vendor153@test.com', 'vendor123');

--
-- 已傾印資料表的索引
--

--
-- 資料表索引 `Admin`
--
ALTER TABLE `Admin`
  ADD PRIMARY KEY (`adminId`);

--
-- 資料表索引 `Announcement`
--
ALTER TABLE `Announcement`
  ADD PRIMARY KEY (`announceId`);

--
-- 資料表索引 `Comment`
--
ALTER TABLE `Comment`
  ADD PRIMARY KEY (`commentId`),
  ADD KEY `fk_comment_user` (`userId`),
  ADD KEY `fk_comment_stall` (`stallId`);

--
-- 資料表索引 `Favorite`
--
ALTER TABLE `Favorite`
  ADD PRIMARY KEY (`favoriteId`),
  ADD UNIQUE KEY `uq_user_stall` (`userId`,`stallId`),
  ADD KEY `fk_favorite_stall` (`stallId`);

--
-- 資料表索引 `Product`
--
ALTER TABLE `Product`
  ADD PRIMARY KEY (`productId`),
  ADD KEY `fk_product_stall` (`stallId`);

--
-- 資料表索引 `Queue`
--
ALTER TABLE `Queue`
  ADD PRIMARY KEY (`queueId`),
  ADD UNIQUE KEY `uq_stall_number` (`stallId`,`queueNumber`),
  ADD KEY `fk_queue_user` (`userId`);

--
-- 資料表索引 `Stall`
--
ALTER TABLE `Stall`
  ADD PRIMARY KEY (`stallId`),
  ADD UNIQUE KEY `uq_zone_pos` (`mapZone`,`mapPosition`),
  ADD KEY `fk_stall_vendor` (`vendorId`);

--
-- 資料表索引 `User`
--
ALTER TABLE `User`
  ADD PRIMARY KEY (`userId`),
  ADD UNIQUE KEY `userEmail` (`userEmail`);

--
-- 資料表索引 `Vendor`
--
ALTER TABLE `Vendor`
  ADD PRIMARY KEY (`vendorId`),
  ADD UNIQUE KEY `vendorEmail` (`vendorEmail`);

--
-- 在傾印的資料表使用自動遞增(AUTO_INCREMENT)
--

--
-- 使用資料表自動遞增(AUTO_INCREMENT) `Admin`
--
ALTER TABLE `Admin`
  MODIFY `adminId` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- 使用資料表自動遞增(AUTO_INCREMENT) `Announcement`
--
ALTER TABLE `Announcement`
  MODIFY `announceId` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- 使用資料表自動遞增(AUTO_INCREMENT) `Comment`
--
ALTER TABLE `Comment`
  MODIFY `commentId` int(11) NOT NULL AUTO_INCREMENT;

--
-- 使用資料表自動遞增(AUTO_INCREMENT) `Favorite`
--
ALTER TABLE `Favorite`
  MODIFY `favoriteId` int(11) NOT NULL AUTO_INCREMENT;

--
-- 使用資料表自動遞增(AUTO_INCREMENT) `Product`
--
ALTER TABLE `Product`
  MODIFY `productId` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=304;

--
-- 使用資料表自動遞增(AUTO_INCREMENT) `Queue`
--
ALTER TABLE `Queue`
  MODIFY `queueId` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- 使用資料表自動遞增(AUTO_INCREMENT) `Stall`
--
ALTER TABLE `Stall`
  MODIFY `stallId` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=151;

--
-- 使用資料表自動遞增(AUTO_INCREMENT) `User`
--
ALTER TABLE `User`
  MODIFY `userId` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- 使用資料表自動遞增(AUTO_INCREMENT) `Vendor`
--
ALTER TABLE `Vendor`
  MODIFY `vendorId` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=154;

--
-- 已傾印資料表的限制式
--

--
-- 資料表的限制式 `Comment`
--
ALTER TABLE `Comment`
  ADD CONSTRAINT `fk_comment_stall` FOREIGN KEY (`stallId`) REFERENCES `Stall` (`stallId`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_comment_user` FOREIGN KEY (`userId`) REFERENCES `User` (`userId`) ON DELETE CASCADE;

--
-- 資料表的限制式 `Favorite`
--
ALTER TABLE `Favorite`
  ADD CONSTRAINT `fk_favorite_stall` FOREIGN KEY (`stallId`) REFERENCES `Stall` (`stallId`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_favorite_user` FOREIGN KEY (`userId`) REFERENCES `User` (`userId`) ON DELETE CASCADE;

--
-- 資料表的限制式 `Product`
--
ALTER TABLE `Product`
  ADD CONSTRAINT `fk_product_stall` FOREIGN KEY (`stallId`) REFERENCES `Stall` (`stallId`) ON DELETE CASCADE;

--
-- 資料表的限制式 `Queue`
--
ALTER TABLE `Queue`
  ADD CONSTRAINT `fk_queue_stall` FOREIGN KEY (`stallId`) REFERENCES `Stall` (`stallId`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_queue_user` FOREIGN KEY (`userId`) REFERENCES `User` (`userId`) ON DELETE CASCADE;

--
-- 資料表的限制式 `Stall`
--
ALTER TABLE `Stall`
  ADD CONSTRAINT `fk_stall_vendor` FOREIGN KEY (`vendorId`) REFERENCES `Vendor` (`vendorId`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
