<?php
require_once __DIR__ . '/../includes/auth.php';
$vendor = require_vendor();

$productId = (int)($_GET['id'] ?? 0);
$is_new    = ($productId === 0);
$page_title = $is_new ? '新增商品' : '編輯商品';

// 取得商家的攤位（供下拉選單用）
$stmt = db()->prepare('SELECT stallId, stallName FROM Stall WHERE vendorId = ? ORDER BY stallId');
$stmt->execute([$vendor['vendorId']]);
$myStalls = $stmt->fetchAll();

if (empty($myStalls)) {
    redirect(base_url('vendor/products.php'));
}

$product = [
    'stallId'     => (int)($_GET['stallId'] ?? $myStalls[0]['stallId']),
    'productName' => '',
    'price'       => 0,
    'productDesc' => '',
    'imageUrl'    => '',
];

if (!$is_new) {
    $stmt = db()->prepare("
        SELECT p.* FROM Product p
        JOIN Stall s ON s.stallId = p.stallId
        WHERE p.productId = ? AND s.vendorId = ?
    ");
    $stmt->execute([$productId, $vendor['vendorId']]);
    $product = $stmt->fetch();
    if (!$product) redirect(base_url('vendor/products.php'));
}

$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_check();
    $stallId     = (int)($_POST['stallId'] ?? 0);
    $productName = trim($_POST['productName'] ?? '');
    $price       = (int)($_POST['price'] ?? 0);
    $productDesc = trim($_POST['productDesc'] ?? '');
    $imageUrl    = trim($_POST['imageUrl'] ?? '');

    // 驗證攤位是否屬於此商家
    $stallIds = array_column($myStalls, 'stallId');
    if (!in_array($stallId, array_map('intval', $stallIds), true)) {
        $error = '無效的攤位';
    } elseif ($productName === '' || $price < 0) {
        $error = '商品名稱與價格為必填，且價格不可為負';
    } else {
        if ($is_new) {
            $stmt = db()->prepare(
                'INSERT INTO Product (stallId, productName, price, productDesc, imageUrl)
                 VALUES (?, ?, ?, ?, ?)'
            );
            $stmt->execute([$stallId, $productName, $price, $productDesc ?: null, $imageUrl ?: null]);
        } else {
            $stmt = db()->prepare(
                'UPDATE Product
                 SET stallId = ?, productName = ?, price = ?, productDesc = ?, imageUrl = ?
                 WHERE productId = ?'
            );
            $stmt->execute([$stallId, $productName, $price, $productDesc ?: null, $imageUrl ?: null, $productId]);
        }
        redirect(base_url('vendor/products.php?msg=saved'));
    }

    $product = [
        'stallId' => $stallId, 'productName' => $productName,
        'price' => $price, 'productDesc' => $productDesc, 'imageUrl' => $imageUrl,
    ];
}

include __DIR__ . '/../includes/header.php';
?>

<div class="layout-sidebar">
  <?php include __DIR__ . '/_sidebar.php'; ?>

  <div>
    <h1 class="page-title"><?= $is_new ? '➕ 新增商品' : '✏️ 編輯商品' ?></h1>
    <a href="<?= base_url('vendor/products.php') ?>" class="btn btn-sm btn-secondary mb-2">← 返回</a>

    <?php if ($error): ?>
      <div class="alert alert-error"><?= e($error) ?></div>
    <?php endif; ?>

    <div class="form-card" style="max-width:none;">
      <form method="post">
        <input type="hidden" name="csrf_token" value="<?= e(csrf_token()) ?>">

        <div class="form-group">
          <label class="form-label">所屬攤位 *</label>
          <select name="stallId" class="form-control" required>
            <?php foreach ($myStalls as $s): ?>
              <option value="<?= $s['stallId'] ?>"
                <?= (int)$product['stallId'] === (int)$s['stallId'] ? 'selected' : '' ?>>
                <?= e($s['stallName']) ?>
              </option>
            <?php endforeach; ?>
          </select>
        </div>

        <div class="form-group">
          <label class="form-label">商品名稱 *</label>
          <input type="text" name="productName" class="form-control" required maxlength="30"
                 value="<?= e($product['productName']) ?>">
        </div>

        <div class="form-group">
          <label class="form-label">價格（NT$）*</label>
          <input type="number" name="price" class="form-control" required min="0"
                 value="<?= (int)$product['price'] ?>">
        </div>

        <div class="form-group">
          <label class="form-label">商品描述</label>
          <textarea name="productDesc" class="form-control" rows="2" maxlength="100"><?= e($product['productDesc'] ?? '') ?></textarea>
        </div>

        <div class="form-group">
          <label class="form-label">商品圖片 URL</label>
          <input type="text" name="imageUrl" class="form-control" maxlength="500"
                 placeholder="https://..."
                 value="<?= e($product['imageUrl'] ?? '') ?>">
        </div>

        <button type="submit" class="btn">儲存</button>
        <a href="<?= base_url('vendor/products.php') ?>" class="btn btn-secondary">取消</a>
      </form>
    </div>
  </div>
</div>

<?php include __DIR__ . '/../includes/footer.php'; ?>
