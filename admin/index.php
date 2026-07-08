<?php
require_once __DIR__ . '/../includes/auth.php';
$page_title = '管理員總覽';
$admin = require_admin();

// 統計
$user_count    = (int)db()->query('SELECT COUNT(*) FROM `User`')->fetchColumn();
$vendor_count  = (int)db()->query('SELECT COUNT(*) FROM Vendor')->fetchColumn();
$pending_count = (int)db()->query("SELECT COUNT(*) FROM Vendor WHERE vendorStatus = 'pending'")->fetchColumn();
$stall_count   = (int)db()->query('SELECT COUNT(*) FROM Stall')->fetchColumn();
$product_count = (int)db()->query('SELECT COUNT(*) FROM Product')->fetchColumn();
$comment_count = (int)db()->query('SELECT COUNT(*) FROM Comment')->fetchColumn();
$announce_count= (int)db()->query('SELECT COUNT(*) FROM Announcement')->fetchColumn();

include __DIR__ . '/../includes/header.php';
?>

<div class="layout-sidebar">
  <?php include __DIR__ . '/_sidebar.php'; ?>

  <div>
    <h1 class="page-title">📊 管理員總覽</h1>
    <p class="text-muted mb-2">您好，<strong><?= e($admin['adminName']) ?></strong>！以下是系統整體狀況。</p>

    <div class="card-grid" style="grid-template-columns:repeat(auto-fill,minmax(180px,1fr));">
      <div class="card" style="padding:20px;text-align:center;">
        <div style="font-size:32px;">👤</div>
        <div style="font-size:13px;color:#666;">使用者數</div>
        <div style="font-size:28px;font-weight:bold;color:var(--primary);"><?= $user_count ?></div>
      </div>
      <div class="card" style="padding:20px;text-align:center;">
        <div style="font-size:32px;">🏪</div>
        <div style="font-size:13px;color:#666;">商家數</div>
        <div style="font-size:28px;font-weight:bold;color:var(--primary);"><?= $vendor_count ?></div>
      </div>
      <div class="card" style="padding:20px;text-align:center;">
        <div style="font-size:32px;">⏳</div>
        <div style="font-size:13px;color:#666;">待審核商家</div>
        <div style="font-size:28px;font-weight:bold;color:<?= $pending_count > 0 ? 'var(--danger)' : 'var(--success)' ?>;">
          <?= $pending_count ?>
        </div>
      </div>
      <div class="card" style="padding:20px;text-align:center;">
        <div style="font-size:32px;">🍜</div>
        <div style="font-size:13px;color:#666;">攤位總數</div>
        <div style="font-size:28px;font-weight:bold;color:var(--primary);"><?= $stall_count ?></div>
      </div>
      <div class="card" style="padding:20px;text-align:center;">
        <div style="font-size:32px;">🍱</div>
        <div style="font-size:13px;color:#666;">商品數</div>
        <div style="font-size:28px;font-weight:bold;color:var(--primary);"><?= $product_count ?></div>
      </div>
      <div class="card" style="padding:20px;text-align:center;">
        <div style="font-size:32px;">💬</div>
        <div style="font-size:13px;color:#666;">評論數</div>
        <div style="font-size:28px;font-weight:bold;color:var(--primary);"><?= $comment_count ?></div>
      </div>
      <div class="card" style="padding:20px;text-align:center;">
        <div style="font-size:32px;">📢</div>
        <div style="font-size:13px;color:#666;">公告數</div>
        <div style="font-size:28px;font-weight:bold;color:var(--primary);"><?= $announce_count ?></div>
      </div>
    </div>

    <h2 class="section-title">📌 快速操作</h2>
    <div class="actions">
      <a href="<?= base_url('admin/announcements.php') ?>" class="btn">📢 管理公告</a>
      <a href="<?= base_url('admin/vendors.php') ?>" class="btn btn-secondary">🏪 商家審核</a>
      <a href="<?= base_url('admin/users.php') ?>" class="btn btn-secondary">👤 使用者管理</a>
    </div>
  </div>
</div>

<?php include __DIR__ . '/../includes/footer.php'; ?>
