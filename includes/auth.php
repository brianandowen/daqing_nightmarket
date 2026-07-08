<?php
/**
 * 驗證輔助函式
 *
 * 三種登入身份分別使用不同 session key：
 *   $_SESSION['user_id']    -> 一般使用者
 *   $_SESSION['vendor_id']  -> 商家
 *   $_SESSION['admin_id']   -> 管理員
 */

require_once __DIR__ . '/../config/db.php';
start_session();

// ── 使用者 ─────────────────────────────────
function current_user(): ?array {
    if (empty($_SESSION['user_id'])) return null;
    static $cache = null;
    if ($cache !== null) return $cache;
    $stmt = db()->prepare('SELECT * FROM `User` WHERE userId = ?');
    $stmt->execute([$_SESSION['user_id']]);
    $cache = $stmt->fetch() ?: null;
    return $cache;
}

function require_user(): array {
    $u = current_user();
    if (!$u) redirect(base_url('login.php'));
    return $u;
}

// ── 商家 ─────────────────────────────────
function current_vendor(): ?array {
    if (empty($_SESSION['vendor_id'])) return null;
    static $cache = null;
    if ($cache !== null) return $cache;
    $stmt = db()->prepare('SELECT * FROM `Vendor` WHERE vendorId = ?');
    $stmt->execute([$_SESSION['vendor_id']]);
    $cache = $stmt->fetch() ?: null;
    return $cache;
}

function require_vendor(): array {
    $v = current_vendor();
    if (!$v) redirect(base_url('vendor/login.php'));
    if ($v['vendorStatus'] !== 'active') {
        // 帳號未審核通過，強制登出
        unset($_SESSION['vendor_id']);
        redirect(base_url('vendor/login.php?err=pending'));
    }
    return $v;
}

// ── 管理員 ─────────────────────────────────
function current_admin(): ?array {
    if (empty($_SESSION['admin_id'])) return null;
    static $cache = null;
    if ($cache !== null) return $cache;
    $stmt = db()->prepare('SELECT * FROM `Admin` WHERE adminId = ?');
    $stmt->execute([$_SESSION['admin_id']]);
    $cache = $stmt->fetch() ?: null;
    return $cache;
}

function require_admin(): array {
    $a = current_admin();
    if (!$a) redirect(base_url('admin/login.php'));
    return $a;
}

// ── CSRF Token（簡易） ─────────────────────
function csrf_token(): string {
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(16));
    }
    return $_SESSION['csrf_token'];
}

function csrf_check(): void {
    $t = $_POST['csrf_token'] ?? '';
    if (!hash_equals($_SESSION['csrf_token'] ?? '', $t)) {
        http_response_code(403);
        die('CSRF 驗證失敗');
    }
}
