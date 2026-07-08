<?php
/**
 * 收藏切換 (POST)
 *   - 如果已收藏 → 取消
 *   - 如果未收藏 → 新增
 */
require_once __DIR__ . '/includes/auth.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    redirect(base_url('stalls.php'));
}
csrf_check();

$user    = require_user();
$stallId = (int)($_POST['stallId'] ?? 0);

if ($stallId <= 0) redirect(base_url('stalls.php'));

// 確認攤位存在
$stmt = db()->prepare('SELECT 1 FROM Stall WHERE stallId = ?');
$stmt->execute([$stallId]);
if (!$stmt->fetchColumn()) redirect(base_url('stalls.php'));

// 檢查是否已收藏
$stmt = db()->prepare('SELECT favoriteId FROM Favorite WHERE userId = ? AND stallId = ?');
$stmt->execute([$user['userId'], $stallId]);
$fav = $stmt->fetchColumn();

if ($fav) {
    // 取消收藏
    $stmt = db()->prepare('DELETE FROM Favorite WHERE favoriteId = ?');
    $stmt->execute([$fav]);
} else {
    // 新增收藏
    $stmt = db()->prepare('INSERT INTO Favorite (userId, stallId) VALUES (?, ?)');
    $stmt->execute([$user['userId'], $stallId]);
}

redirect(base_url('stall.php?id=' . $stallId));
