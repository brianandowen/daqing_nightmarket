<?php
require_once __DIR__ . '/../includes/auth.php';
$page_title = '商家審核';
$admin = require_admin();

// 處理審核動作
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_check();
    $vendorId = (int)($_POST['vendorId'] ?? 0);
    $action   = $_POST['action'] ?? '';

    if ($vendorId > 0 && in_array($action, ['active', 'pending', 'rejected'], true)) {
        $stmt = db()->prepare('UPDATE Vendor SET vendorStatus = ? WHERE vendorId = ?');
        $stmt->execute([$action, $vendorId]);
        redirect(base_url('admin/vendors.php?msg=updated'));
    }
}

// 處理刪除
if (($_GET['delete'] ?? '') !== '') {
    $delId = (int)$_GET['delete'];
    $stmt = db()->prepare('DELETE FROM Vendor WHERE vendorId = ?');
    $stmt->execute([$delId]);
    redirect(base_url('admin/vendors.php?msg=deleted'));
}

// 篩選
$filter = $_GET['filter'] ?? 'all';
$sql = 'SELECT v.*, (SELECT COUNT(*) FROM Stall s WHERE s.vendorId = v.vendorId) AS stall_count FROM Vendor v';
$params = [];
if ($filter !== 'all') {
    $sql .= ' WHERE vendorStatus = ?';
    $params[] = $filter;
}
$sql .= ' ORDER BY CASE vendorStatus WHEN \'pending\' THEN 0 WHEN \'active\' THEN 1 ELSE 2 END, vendorId DESC';

$stmt = db()->prepare($sql);
$stmt->execute($params);
$vendors = $stmt->fetchAll();

$msg = $_GET['msg'] ?? '';

include __DIR__ . '/../includes/header.php';
?>

<div class="layout-sidebar">
  <?php include __DIR__ . '/_sidebar.php'; ?>

  <div>
    <h1 class="page-title">🏪 商家審核</h1>

    <?php if ($msg === 'updated'): ?>
      <div class="alert alert-success">狀態已更新</div>
    <?php elseif ($msg === 'deleted'): ?>
      <div class="alert alert-success">商家已刪除</div>
    <?php endif; ?>

    <div class="filter-bar">
      <a href="?filter=all"      class="filter-tag <?= $filter === 'all'      ? 'active' : '' ?>">全部</a>
      <a href="?filter=pending"  class="filter-tag <?= $filter === 'pending'  ? 'active' : '' ?>">待審核</a>
      <a href="?filter=active"   class="filter-tag <?= $filter === 'active'   ? 'active' : '' ?>">已通過</a>
      <a href="?filter=rejected" class="filter-tag <?= $filter === 'rejected' ? 'active' : '' ?>">已拒絕</a>
    </div>

    <p class="text-muted mb-2">共 <?= count($vendors) ?> 個商家</p>

    <?php if (empty($vendors)): ?>
      <div class="empty-state">
        <div class="empty-state-icon">🏪</div>
        <p>無符合條件的商家</p>
      </div>
    <?php else: ?>
      <table class="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>商家名稱</th>
            <th>聯絡資訊</th>
            <th>狀態</th>
            <th>攤位數</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <?php foreach ($vendors as $v): ?>
          <tr>
            <td><?= (int)$v['vendorId'] ?></td>
            <td><strong><?= e($v['vendorName']) ?></strong></td>
            <td style="font-size:13px;">
              📧 <?= e($v['vendorEmail'] ?? '—') ?><br>
              📞 <?= e($v['vendorPhone'] ?? '—') ?>
            </td>
            <td>
              <?php if ($v['vendorStatus'] === 'active'): ?>
                <span style="color:var(--success);font-weight:bold;">✅ 已通過</span>
              <?php elseif ($v['vendorStatus'] === 'pending'): ?>
                <span style="color:#e67e22;font-weight:bold;">⏳ 待審核</span>
              <?php else: ?>
                <span style="color:var(--danger);">❌ 已拒絕</span>
              <?php endif; ?>
            </td>
            <td><?= (int)$v['stall_count'] ?></td>
            <td>
              <div class="actions">
                <?php if ($v['vendorStatus'] !== 'active'): ?>
                  <form method="post" style="display:inline;">
                    <input type="hidden" name="csrf_token" value="<?= e(csrf_token()) ?>">
                    <input type="hidden" name="vendorId" value="<?= (int)$v['vendorId'] ?>">
                    <input type="hidden" name="action" value="active">
                    <button type="submit" class="btn btn-sm btn-success">通過</button>
                  </form>
                <?php endif; ?>
                <?php if ($v['vendorStatus'] !== 'rejected'): ?>
                  <form method="post" style="display:inline;">
                    <input type="hidden" name="csrf_token" value="<?= e(csrf_token()) ?>">
                    <input type="hidden" name="vendorId" value="<?= (int)$v['vendorId'] ?>">
                    <input type="hidden" name="action" value="rejected">
                    <button type="submit" class="btn btn-sm btn-secondary"
                            onclick="return confirm('確定拒絕此商家？');">拒絕</button>
                  </form>
                <?php endif; ?>
                <a href="?delete=<?= $v['vendorId'] ?>" class="btn btn-sm btn-danger"
                   onclick="return confirm('確定刪除此商家？相關的攤位、商品、評論、收藏都會被刪除！');">刪除</a>
              </div>
            </td>
          </tr>
          <?php endforeach; ?>
        </tbody>
      </table>
    <?php endif; ?>
  </div>
</div>

<?php include __DIR__ . '/../includes/footer.php'; ?>
