<?php
/**
 * 資料庫連線設定
 * 使用 PDO 連接 MySQL（XAMPP 預設）
 *
 * 預設值：
 *   host = localhost
 *   port = 3306
 *   user = root
 *   password = (空白，XAMPP 預設)
 *   db   = daqing_nightmarket
 *
 * 如果你的 XAMPP MySQL 有設密碼，請修改下方 DB_PASS。
 */

define('DB_HOST', '127.0.0.1');
define('DB_PORT', '3306');
define('DB_NAME', 'daqing_nightmarket');
define('DB_USER', 'root');
define('DB_PASS', ''); // XAMPP 預設沒密碼

function db(): PDO {
    static $pdo = null;
    if ($pdo === null) {
        $dsn = sprintf(
            'mysql:host=%s;port=%s;dbname=%s;charset=utf8mb4',
            DB_HOST, DB_PORT, DB_NAME
        );
        try {
            $pdo = new PDO($dsn, DB_USER, DB_PASS, [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false,
            ]);
        } catch (PDOException $e) {
            die('資料庫連線失敗：' . htmlspecialchars($e->getMessage()));
        }
    }
    return $pdo;
}

/**
 * 啟動 session（如果尚未啟動）
 */
function start_session(): void {
    if (session_status() === PHP_SESSION_NONE) {
        session_start();
    }
}

/**
 * HTML 跳脫，避免 XSS
 */
function e(?string $s): string {
    return htmlspecialchars($s ?? '', ENT_QUOTES, 'UTF-8');
}

/**
 * 取得 base URL，方便連結用
 */
function base_url(string $path = ''): string {
    $scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
    $host   = $_SERVER['HTTP_HOST'] ?? 'localhost';
    // 取得目前在哪個資料夾下執行
    $script = dirname($_SERVER['SCRIPT_NAME']);
    $script = rtrim(str_replace('\\', '/', $script), '/');
    // 處理 vendor/ 或 admin/ 子目錄
    if (str_ends_with($script, '/vendor') || str_ends_with($script, '/admin')) {
        $script = substr($script, 0, strrpos($script, '/'));
    }
    return $scheme . '://' . $host . $script . '/' . ltrim($path, '/');
}

/**
 * 重定向
 */
function redirect(string $url): void {
    header('Location: ' . $url);
    exit;
}
