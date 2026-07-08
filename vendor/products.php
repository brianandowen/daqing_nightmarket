<?php
require_once __DIR__ . '/../includes/auth.php';
$page_title = '商品管理';
$vendor = require_vendor();

// 處理刪除
if (($_GET['delete'] ?? '') !== '') {
    $delId = (int)$_GET['delete'];
    // 確認商品屬於此商家旗下的攤位
    $stmt = db()->prepare("
        DELETE p FROM Product p
        JOIN Stall s ON s.stallId = p.stallId
        WHERE p.productId = ? AND s.vendorId = ?
    ");
    $stmt->execute([$delId, $vendor['vendorId']]);
    redirect(base_url('vendor/products.php?msg=deleted'));
}

// 篩選：可選擇某攤位
$stallFilter = (int)($_GET['stall'] ?? 0);

// 取得商家的攤位列表
$stmt = db()->prepare('SELECT stallId, stallName FROM Stall WHERE vendorId = ? ORDER BY stallId');
$stmt->execute([$vendor['vendorId']]);
$myStalls = $stmt->fetchAll();

$sql = "
    SELECT p.*, s.stallName
    FROM Product p
    JOIN Stall s ON s.stallId = p.stallId
    WHERE s.vendorId = :vid
";
$params = [':vid' => $vendor['vendorId']];
if ($stallFilter > 0) {
    $sql .= ' AND p.stallId = :sid';
    $params[':sid'] = $stallFilter;
}
$sql .= ' ORDER BY p.productId DESC';

$stmt = db()->prepare($sql);
$stmt->execute($params);
$products = $stmt->fetchAll();

$msg = $_GET['msg'] ?? '';

include __DIR__ . '/../includes/header.php';
?>

<div class="layout-sidebar">
  <?php include __DIR__ . '/_sidebar.php'; ?>

  <div>
    <h1 class="page-title">🍱 商品管理</h1>

    <?php if ($msg === 'deleted'): ?>
      <div class="alert alert-success">商品已刪除</div>
    <?php elseif ($msg === 'saved'): ?>
      <div class="alert alert-success">商品已儲存</div>
    <?php endif; ?>

    <?php if (empty($myStalls)): ?>
      <div class="alert alert-info">
        請先新增一個攤位，才能管理商品。
        <a href="<?= base_url('vendor/stall_edit.php') ?>">立刻新增攤位 →</a>
      </div>
    <?php else: ?>

    <div class="filter-bar">
      <a href="<?= base_url('vendor/products.php') ?>"
         class="filter-tag <?= $stallFilter === 0 ? 'active' : '' ?>">全部</a>
      <?php foreach ($myStalls as $s): ?>
        <a href="?stall=<?= $s['stallId'] ?>"
           class="filter-tag <?= $stallFilter === (int)$s['stallId'] ? 'active' : '' ?>">
          <?= e($s['stallName']) ?>
        </a>
      <?php endforeach; ?>
    </div>

    <div class="mb-2">
      <a href="<?= base_url('vendor/product_edit.php' . ($stallFilter > 0 ? '?stallId=' . $stallFilter : '')) ?>"
         class="btn">➕ 新增商品</a>
    </div>

    <?php if (empty($products)): ?>
      <div class="empty-state">
        <div class="empty-state-icon">🍱</div>
        <p>尚無商品</p>
      </div>
    <?php else: ?>
      <table class="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>商品名稱</th>
            <th>所屬攤位</th>
            <th>價格</th>
            <th>描述</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <?php foreach ($products as $p): ?>
          <tr>
            <td><?= (int)$p['productId'] ?></td>
            <td><strong><?= e($p['productName']) ?></strong></td>
            <td><?= e($p['stallName']) ?></td>
            <td>NT$ <?= number_format($p['price']) ?></td>
            <td style="font-size:13px;color:#666;">
              <?= e(mb_substr($p['productDesc'] ?? '', 0, 30)) ?>
            </td>
            <td>
              <div class="actions">
                <a href="<?= base_url('vendor/product_edit.php?id=' . $p['productId']) ?>"
                   class="btn btn-sm">編輯</a>
                <a href="?delete=<?= $p['productId'] ?>"
                   class="btn btn-sm btn-danger"
                   onclick="return confirm('確定刪除此商品？');">刪除</a>
              </div>
            </td>
          </tr>
          <?php endforeach; ?>
        </tbody>
      </table>
    <?php endif; ?>

    <?php endif; ?>
  </div>
</div>

<?php include __DIR__ . '/../includes/footer.php'; ?>
