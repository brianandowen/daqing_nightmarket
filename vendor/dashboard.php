<?php
require_once __DIR__ . '/../includes/auth.php';
$page_title = '商家儀表板';
$vendor = require_vendor();

// 統計
$stmt = db()->prepare('SELECT COUNT(*) FROM Stall WHERE vendorId = ?');
$stmt->execute([$vendor['vendorId']]);
$stall_count = (int)$stmt->fetchColumn();

$stmt = db()->prepare("
    SELECT COUNT(*) FROM Product p
    JOIN Stall s ON s.stallId = p.stallId
    WHERE s.vendorId = ?
");
$stmt->execute([$vendor['vendorId']]);
$product_count = (int)$stmt->fetchColumn();

$stmt = db()->prepare("
    SELECT COUNT(*) FROM Comment c
    JOIN Stall s ON s.stallId = c.stallId
    WHERE s.vendorId = ?
");
$stmt->execute([$vendor['vendorId']]);
$comment_count = (int)$stmt->fetchColumn();

$stmt = db()->prepare("
    SELECT COUNT(*) FROM Comment c
    JOIN Stall s ON s.stallId = c.stallId
    WHERE s.vendorId = ? AND c.reply IS NULL
");
$stmt->execute([$vendor['vendorId']]);
$unreplied = (int)$stmt->fetchColumn();

include __DIR__ . '/../includes/header.php';
?>

<div class="layout-sidebar">
  <?php include __DIR__ . '/_sidebar.php'; ?>

  <div>
    <h1 class="page-title">📊 儀表板</h1>
    <p class="text-muted mb-2">歡迎回來，<strong><?= e($vendor['vendorName']) ?></strong> 老闆！</p>

    <div class="card-grid" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr));">
      <div class="card" style="padding:24px;text-align:center;">
        <div style="font-size:36px;margin-bottom:8px;">🏪</div>
        <div style="font-size:14px;color:#666;">攤位數</div>
        <div style="font-size:32px;font-weight:bold;color:var(--primary);"><?= $stall_count ?></div>
      </div>
      <div class="card" style="padding:24px;text-align:center;">
        <div style="font-size:36px;margin-bottom:8px;">🍱</div>
        <div style="font-size:14px;color:#666;">商品數</div>
        <div style="font-size:32px;font-weight:bold;color:var(--primary);"><?= $product_count ?></div>
      </div>
      <div class="card" style="padding:24px;text-align:center;">
        <div style="font-size:36px;margin-bottom:8px;">💬</div>
        <div style="font-size:14px;color:#666;">評論數</div>
        <div style="font-size:32px;font-weight:bold;color:var(--primary);"><?= $comment_count ?></div>
      </div>
      <div class="card" style="padding:24px;text-align:center;">
        <div style="font-size:36px;margin-bottom:8px;">📝</div>
        <div style="font-size:14px;color:#666;">待回覆評論</div>
        <div style="font-size:32px;font-weight:bold;color:<?= $unreplied > 0 ? 'var(--danger)' : 'var(--success)' ?>;">
          <?= $unreplied ?>
        </div>
      </div>
    </div>

    <h2 class="section-title">📌 快速操作</h2>
    <div class="actions">
      <a href="<?= base_url('vendor/stall_edit.php') ?>" class="btn">➕ 新增攤位</a>
      <a href="<?= base_url('vendor/stalls.php') ?>" class="btn btn-secondary">🏪 管理攤位</a>
      <a href="<?= base_url('vendor/products.php') ?>" class="btn btn-secondary">🍱 管理商品</a>
      <a href="<?= base_url('vendor/comments.php') ?>" class="btn btn-secondary">💬 回覆評論</a>
    </div>
  </div>
</div>

<?php include __DIR__ . '/../includes/footer.php'; ?>
