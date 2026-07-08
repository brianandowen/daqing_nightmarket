<?php
/**
 * 線上抽號 (POST)
 *   會員對某攤位抽一張號碼牌。
 *   號碼為「該攤位目前最大號碼 + 1」（每攤獨立計算）。
 *   同一人可以同時排多個攤位，但同一攤位若已有等待中或已叫到的號碼牌，不可重複抽。
 */
require_once __DIR__ . '/includes/auth.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    redirect(base_url('stalls.php'));
}
csrf_check();

$user    = require_user();
$stallId = (int)($_POST['stallId'] ?? 0);

if ($stallId <= 0) redirect(base_url('stalls.php'));

// 確認攤位存在且營業中
$stmt = db()->prepare("SELECT * FROM Stall WHERE stallId = ? AND status = 'active'");
$stmt->execute([$stallId]);
$stall = $stmt->fetch();
if (!$stall) redirect(base_url('stalls.php'));

// 檢查：同一攤位是否已經有「等待中或已叫到」的號碼牌（避免同一人重複排同一攤）
$stmt = db()->prepare("
    SELECT 1 FROM Queue
    WHERE userId = ? AND stallId = ? AND status IN ('waiting', 'called')
");
$stmt->execute([$user['userId'], $stallId]);
if ($stmt->fetchColumn()) {
    // 已經在排隊，直接導向我的排隊頁
    redirect(base_url('my_queue.php?msg=already'));
}

// 抽號：取該攤目前最大號碼 +1，UNIQUE 約束保證不撞號，撞號就重試
$maxRetry = 5;
$success  = false;
for ($i = 0; $i < $maxRetry && !$success; $i++) {
    $stmt = db()->prepare('SELECT COALESCE(MAX(queueNumber), 0) + 1 FROM Queue WHERE stallId = ?');
    $stmt->execute([$stallId]);
    $nextNumber = (int)$stmt->fetchColumn();

    try {
        $stmt = db()->prepare(
            'INSERT INTO Queue (stallId, userId, queueNumber, status)
             VALUES (?, ?, ?, ?)'
        );
        $stmt->execute([$stallId, $user['userId'], $nextNumber, 'waiting']);
        $success = true;
    } catch (PDOException $e) {
        // 撞號（UNIQUE 衝突）→ 重新計算再試
        if ($e->getCode() === '23000') {
            continue;
        }
        throw $e;
    }
}

if ($success) {
    redirect(base_url('my_queue.php?msg=taken'));
} else {
    redirect(base_url('stall.php?id=' . $stallId . '&err=queue'));
}
