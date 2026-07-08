<?php
/**
 * 排隊狀態查詢 API（給前端輪詢用，回傳 JSON）
 *   回傳目前登入會員所有「等待中 / 已叫到」的號碼牌狀態。
 *   每張牌包含：攤位名稱、我的號碼、該攤目前叫到幾號、我前面還有幾組、狀態。
 */
require_once __DIR__ . '/includes/auth.php';

header('Content-Type: application/json; charset=utf-8');

$user = current_user();
if (!$user) {
    echo json_encode(['error' => 'not_logged_in']);
    exit;
}

// 取得我所有 waiting / called 的號碼牌
$stmt = db()->prepare("
    SELECT q.queueId, q.stallId, q.queueNumber, q.status, s.stallName
    FROM Queue q
    JOIN Stall s ON s.stallId = q.stallId
    WHERE q.userId = ? AND q.status IN ('waiting', 'called')
    ORDER BY q.createdAt ASC
");
$stmt->execute([$user['userId']]);
$tickets = $stmt->fetchAll();

$result = [];
foreach ($tickets as $t) {
    // 該攤位目前叫到幾號（最大的 called 號碼）
    $stmt = db()->prepare("
        SELECT COALESCE(MAX(queueNumber), 0)
        FROM Queue
        WHERE stallId = ? AND status = 'called'
    ");
    $stmt->execute([$t['stallId']]);
    $nowCalling = (int)$stmt->fetchColumn();

    // 我前面還有幾組（status=waiting 且號碼比我小）
    $stmt = db()->prepare("
        SELECT COUNT(*)
        FROM Queue
        WHERE stallId = ? AND status = 'waiting' AND queueNumber < ?
    ");
    $stmt->execute([$t['stallId'], $t['queueNumber']]);
    $ahead = (int)$stmt->fetchColumn();

    $result[] = [
        'queueId'     => (int)$t['queueId'],
        'stallId'     => (int)$t['stallId'],
        'stallName'   => $t['stallName'],
        'myNumber'    => (int)$t['queueNumber'],
        'nowCalling'  => $nowCalling,
        'ahead'       => $ahead,
        'status'      => $t['status'],  // waiting / called
    ];
}

echo json_encode(['tickets' => $result], JSON_UNESCAPED_UNICODE);
