<?php
require_once __DIR__ . '/../includes/auth.php';
$page_title = '叫號管理';
$vendor = require_vendor();

// 處理叫號動作 (POST)
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_check();
    $action  = $_POST['action'] ?? '';
    $stallId = (int)($_POST['stallId'] ?? 0);
    $queueId = (int)($_POST['queueId'] ?? 0);

    // 確認該攤位屬於此商家（安全檢查）
    $stmt = db()->prepare('SELECT 1 FROM Stall WHERE stallId = ? AND vendorId = ?');
    $stmt->execute([$stallId, $vendor['vendorId']]);
    $owned = (bool)$stmt->fetchColumn();

    if ($owned) {
        if ($action === 'call_next') {
            // 叫下一號：把該攤位「最小號碼的 waiting」變成 called
            $stmt = db()->prepare("
                SELECT queueId FROM Queue
                WHERE stallId = ? AND status = 'waiting'
                ORDER BY queueNumber ASC
                LIMIT 1
            ");
            $stmt->execute([$stallId]);
            $nextId = $stmt->fetchColumn();
            if ($nextId) {
                $stmt = db()->prepare("UPDATE Queue SET status = 'called' WHERE queueId = ?");
                $stmt->execute([$nextId]);
            }
        } elseif ($action === 'done' && $queueId > 0) {
            // 完成：把 called 標記成 done
            $stmt = db()->prepare("
                UPDATE Queue SET status = 'done'
                WHERE queueId = ? AND stallId = ? AND status = 'called'
            ");
            $stmt->execute([$queueId, $stallId]);
        }
    }
    redirect(base_url('vendor/queue.php?stall=' . $stallId));
}

// 取得商家的攤位清單
$stmt = db()->prepare('SELECT stallId, stallName FROM Stall WHERE vendorId = ? ORDER BY stallId');
$stmt->execute([$vendor['vendorId']]);
$myStalls = $stmt->fetchAll();

// 目前選擇的攤位（預設第一個）
$selectedStall = (int)($_GET['stall'] ?? ($myStalls[0]['stallId'] ?? 0));

// 取得該攤位的排隊資料（waiting + called）
$waiting = [];
$called  = [];
$nowCalling = 0;
if ($selectedStall > 0) {
    // 確認攤位屬於此商家
    $valid = false;
    foreach ($myStalls as $s) {
        if ((int)$s['stallId'] === $selectedStall) { $valid = true; break; }
    }
    if ($valid) {
        $stmt = db()->prepare("
            SELECT q.*, u.userName
            FROM Queue q
            JOIN `User` u ON u.userId = q.userId
            WHERE q.stallId = ? AND q.status = 'waiting'
            ORDER BY q.queueNumber ASC
        ");
        $stmt->execute([$selectedStall]);
        $waiting = $stmt->fetchAll();

        $stmt = db()->prepare("
            SELECT q.*, u.userName
            FROM Queue q
            JOIN `User` u ON u.userId = q.userId
            WHERE q.stallId = ? AND q.status = 'called'
            ORDER BY q.queueNumber ASC
        ");
        $stmt->execute([$selectedStall]);
        $called = $stmt->fetchAll();

        $stmt = db()->prepare("
            SELECT COALESCE(MAX(queueNumber), 0) FROM Queue
            WHERE stallId = ? AND status = 'called'
        ");
        $stmt->execute([$selectedStall]);
        $nowCalling = (int)$stmt->fetchColumn();
    }
}

include __DIR__ . '/../includes/header.php';
?>

<div class="layout-sidebar">
  <?php include __DIR__ . '/_sidebar.php'; ?>

  <div>
    <h1 class="page-title">🔔 叫號管理</h1>

    <?php if (empty($myStalls)): ?>
      <div class="alert alert-info">
        請先新增一個攤位才能使用叫號功能。
        <a href="<?= base_url('vendor/stall_edit.php') ?>">立刻新增攤位 →</a>
      </div>
    <?php else: ?>

    <!-- 攤位切換 -->
    <div class="filter-bar">
      <?php foreach ($myStalls as $s): ?>
        <a href="?stall=<?= $s['stallId'] ?>"
           class="filter-tag <?= $selectedStall === (int)$s['stallId'] ? 'active' : '' ?>">
          <?= e($s['stallName']) ?>
        </a>
      <?php endforeach; ?>
    </div>

    <!-- 目前叫到幾號 + 叫下一號按鈕 -->
    <div class="card" style="padding:24px;text-align:center;margin-bottom:20px;">
      <div style="font-size:14px;color:#999;">目前叫到號碼</div>
      <div style="font-size:56px;font-weight:bold;color:#d63031;line-height:1.2;"><?= $nowCalling ?></div>
      <form method="post" style="margin-top:12px;">
        <input type="hidden" name="csrf_token" value="<?= e(csrf_token()) ?>">
        <input type="hidden" name="action" value="call_next">
        <input type="hidden" name="stallId" value="<?= $selectedStall ?>">
        <button type="submit" class="btn" <?= empty($waiting) ? 'disabled style="opacity:0.5;cursor:not-allowed;"' : '' ?>>
          🔔 叫下一號
        </button>
        <?php if (empty($waiting)): ?>
          <p class="text-muted" style="margin-top:8px;font-size:13px;">目前沒有等待中的客人</p>
        <?php endif; ?>
      </form>
    </div>

    <!-- 已叫號（進行中）-->
    <h2 class="section-title">📢 已叫號（進行中）</h2>
    <?php if (empty($called)): ?>
      <p class="text-muted mb-2">沒有進行中的號碼</p>
    <?php else: ?>
      <table class="table mb-2">
        <thead>
          <tr><th>號碼</th><th>會員</th><th>操作</th></tr>
        </thead>
        <tbody>
          <?php foreach ($called as $c): ?>
          <tr>
            <td style="font-size:20px;font-weight:bold;color:#00b894;"><?= (int)$c['queueNumber'] ?></td>
            <td><?= e($c['userName']) ?></td>
            <td>
              <form method="post" style="display:inline;">
                <input type="hidden" name="csrf_token" value="<?= e(csrf_token()) ?>">
                <input type="hidden" name="action" value="done">
                <input type="hidden" name="stallId" value="<?= $selectedStall ?>">
                <input type="hidden" name="queueId" value="<?= (int)$c['queueId'] ?>">
                <button type="submit" class="btn btn-sm btn-success">✓ 完成取餐</button>
              </form>
            </td>
          </tr>
          <?php endforeach; ?>
        </tbody>
      </table>
    <?php endif; ?>

    <!-- 等待中清單 -->
    <h2 class="section-title">⏳ 等待中（<?= count($waiting) ?> 組）</h2>
    <?php if (empty($waiting)): ?>
      <div class="empty-state">
        <div class="empty-state-icon">🎫</div>
        <p>目前沒有人在排隊</p>
      </div>
    <?php else: ?>
      <table class="table">
        <thead>
          <tr><th>順序</th><th>號碼</th><th>會員</th><th>抽號時間</th></tr>
        </thead>
        <tbody>
          <?php foreach ($waiting as $i => $w): ?>
          <tr>
            <td><?= $i + 1 ?></td>
            <td style="font-size:20px;font-weight:bold;color:#d63031;"><?= (int)$w['queueNumber'] ?></td>
            <td><?= e($w['userName']) ?></td>
            <td style="font-size:13px;color:#666;"><?= e($w['createdAt']) ?></td>
          </tr>
          <?php endforeach; ?>
        </tbody>
      </table>
    <?php endif; ?>

    <?php endif; ?>
  </div>
</div>

<?php include __DIR__ . '/../includes/footer.php'; ?>
