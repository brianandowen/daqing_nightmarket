<?php
require_once __DIR__ . '/../includes/auth.php';
$page_title = '攤位管理';
$vendor = require_vendor();

// 處理刪除
if (($_GET['delete'] ?? '') !== '') {
    $delId = (int)$_GET['delete'];
    $stmt = db()->prepare('DELETE FROM Stall WHERE stallId = ? AND vendorId = ?');
    $stmt->execute([$delId, $vendor['vendorId']]);
    redirect(base_url('vendor/stalls.php?msg=deleted'));
}

$stmt = db()->prepare("
    SELECT s.*,
           (SELECT COUNT(*) FROM Product p WHERE p.stallId = s.stallId) AS product_count,
           (SELECT COUNT(*) FROM Comment c WHERE c.stallId = s.stallId) AS comment_count
    FROM Stall s
    WHERE s.vendorId = ?
    ORDER BY s.stallId DESC
");
$stmt->execute([$vendor['vendorId']]);
$stalls = $stmt->fetchAll();

$msg = $_GET['msg'] ?? '';

include __DIR__ . '/../includes/header.php';
?>

<div class="layout-sidebar">
  <?php include __DIR__ . '/_sidebar.php'; ?>

  <div>
    <h1 class="page-title">🏪 攤位管理</h1>

    <?php if ($msg === 'deleted'): ?>
      <div class="alert alert-success">攤位已刪除</div>
    <?php elseif ($msg === 'saved'): ?>
      <div class="alert alert-success">攤位已儲存</div>
    <?php endif; ?>

    <div class="mb-2">
      <a href="<?= base_url('vendor/stall_edit.php') ?>" class="btn">➕ 新增攤位</a>
    </div>

    <?php if (empty($stalls)): ?>
      <div class="empty-state">
        <div class="empty-state-icon">🏪</div>
        <p>還沒有任何攤位，趕快新增第一個吧！</p>
      </div>
    <?php else: ?>
      <table class="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>攤位名稱</th>
            <th>類別</th>
            <th>狀態</th>
            <th>商品 / 評論</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <?php foreach ($stalls as $s): ?>
          <tr>
            <td><?= (int)$s['stallId'] ?></td>
            <td><strong><?= e($s['stallName']) ?></strong></td>
            <td><span class="badge"><?= e($s['category']) ?></span></td>
            <td>
              <?php if ($s['status'] === 'active'): ?>
                <span style="color:var(--success);">● 上架中</span>
              <?php else: ?>
                <span style="color:#999;">● 下架</span>
              <?php endif; ?>
            </td>
            <td>🍱 <?= (int)$s['product_count'] ?> / 💬 <?= (int)$s['comment_count'] ?></td>
            <td>
              <div class="actions">
                <a href="<?= base_url('stall.php?id=' . $s['stallId']) ?>" target="_blank"
                   class="btn btn-sm btn-secondary">預覽</a>
                <a href="<?= base_url('vendor/stall_edit.php?id=' . $s['stallId']) ?>"
                   class="btn btn-sm">編輯</a>
                <a href="?delete=<?= $s['stallId'] ?>"
                   class="btn btn-sm btn-danger"
                   onclick="return confirm('確定刪除此攤位？相關的商品、評論、收藏也會一起被刪除！');">刪除</a>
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
