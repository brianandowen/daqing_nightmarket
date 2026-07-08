<?php
/**
 * 評論送出 (POST)
 */
require_once __DIR__ . '/includes/auth.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    redirect(base_url('stalls.php'));
}
csrf_check();

$user    = require_user();
$stallId = (int)($_POST['stallId'] ?? 0);
$rating  = (int)($_POST['rating'] ?? 0);
$content = trim($_POST['content'] ?? '');

if ($stallId <= 0 || $rating < 1 || $rating > 5) {
    redirect(base_url('stalls.php'));
}
if (mb_strlen($content) > 200) {
    $content = mb_substr($content, 0, 200);
}

// 確認攤位存在
$stmt = db()->prepare('SELECT 1 FROM Stall WHERE stallId = ?');
$stmt->execute([$stallId]);
if (!$stmt->fetchColumn()) redirect(base_url('stalls.php'));

$stmt = db()->prepare(
    'INSERT INTO Comment (userId, stallId, rating, content)
     VALUES (?, ?, ?, ?)'
);
$stmt->execute([$user['userId'], $stallId, $rating, $content !== '' ? $content : null]);

redirect(base_url('stall.php?id=' . $stallId . '#comments'));
