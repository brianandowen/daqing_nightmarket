<?php
require_once __DIR__ . '/../includes/auth.php';
$vendor = require_vendor();

$stallId = (int)($_GET['id'] ?? 0);
$is_new  = ($stallId === 0);
$page_title = $is_new ? '新增攤位' : '編輯攤位';

// 編輯模式：先抓資料、檢查權限
$stall = [
    'stallName'   => '',
    'category'    => '炸物',
    'description' => '',
    'openTime'    => '',
    'imageUrl'    => '',
    'status'      => 'active',
];
if (!$is_new) {
    $stmt = db()->prepare('SELECT * FROM Stall WHERE stallId = ? AND vendorId = ?');
    $stmt->execute([$stallId, $vendor['vendorId']]);
    $stall = $stmt->fetch();
    if (!$stall) redirect(base_url('vendor/stalls.php'));
}

$error = '';
$categories = ['炸物','飲料','小吃','甜點','燒烤','湯品','滷味','海鮮','素食','異國料理'];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_check();
    $stallName   = trim($_POST['stallName'] ?? '');
    $category    = $_POST['category'] ?? '';
    $description = trim($_POST['description'] ?? '');
    $openTime    = trim($_POST['openTime'] ?? '');
    $imageUrl    = trim($_POST['imageUrl'] ?? '');
    $status      = $_POST['status'] ?? 'active';

    if ($stallName === '' || $category === '') {
        $error = '攤位名稱與類別為必填';
    } elseif (!in_array($category, $categories, true)) {
        $error = '無效的類別';
    } elseif (!in_array($status, ['active', 'inactive'], true)) {
        $error = '無效的狀態';
    } else {
        if ($is_new) {
            $stmt = db()->prepare(
                'INSERT INTO Stall (vendorId, stallName, category, description, openTime, imageUrl, status)
                 VALUES (?, ?, ?, ?, ?, ?, ?)'
            );
            $stmt->execute([
                $vendor['vendorId'], $stallName, $category,
                $description ?: null, $openTime ?: null, $imageUrl ?: null, $status
            ]);
        } else {
            $stmt = db()->prepare(
                'UPDATE Stall
                 SET stallName = ?, category = ?, description = ?, openTime = ?, imageUrl = ?, status = ?
                 WHERE stallId = ? AND vendorId = ?'
            );
            $stmt->execute([
                $stallName, $category, $description ?: null,
                $openTime ?: null, $imageUrl ?: null, $status,
                $stallId, $vendor['vendorId']
            ]);
        }
        redirect(base_url('vendor/stalls.php?msg=saved'));
    }

    // 表單錯誤時保留輸入
    $stall = [
        'stallName' => $stallName, 'category' => $category,
        'description' => $description, 'openTime' => $openTime,
        'imageUrl' => $imageUrl, 'status' => $status,
    ];
}

include __DIR__ . '/../includes/header.php';
?>

<div class="layout-sidebar">
  <?php include __DIR__ . '/_sidebar.php'; ?>

  <div>
    <h1 class="page-title"><?= $is_new ? '➕ 新增攤位' : '✏️ 編輯攤位' ?></h1>
    <a href="<?= base_url('vendor/stalls.php') ?>" class="btn btn-sm btn-secondary mb-2">← 返回</a>

    <?php if ($error): ?>
      <div class="alert alert-error"><?= e($error) ?></div>
    <?php endif; ?>

    <div class="form-card" style="max-width:none;">
      <form method="post">
        <input type="hidden" name="csrf_token" value="<?= e(csrf_token()) ?>">

        <div class="form-group">
          <label class="form-label">攤位名稱 *</label>
          <input type="text" name="stallName" class="form-control" required maxlength="30"
                 value="<?= e($stall['stallName']) ?>">
        </div>

        <div class="form-group">
          <label class="form-label">類別 *</label>
          <select name="category" class="form-control" required>
            <?php foreach ($categories as $cat): ?>
              <option value="<?= e($cat) ?>" <?= $stall['category'] === $cat ? 'selected' : '' ?>>
                <?= e($cat) ?>
              </option>
            <?php endforeach; ?>
          </select>
        </div>

        <div class="form-group">
          <label class="form-label">描述</label>
          <textarea name="description" class="form-control" rows="3" maxlength="200"
                    placeholder="介紹一下你的攤位..."><?= e($stall['description'] ?? '') ?></textarea>
        </div>

        <div class="form-group">
          <label class="form-label">營業時間</label>
          <input type="text" name="openTime" class="form-control" maxlength="20"
                 placeholder="例如：17:00-23:00"
                 value="<?= e($stall['openTime'] ?? '') ?>">
        </div>

        <div class="form-group">
          <label class="form-label">攤位圖片 URL</label>
          <input type="text" name="imageUrl" class="form-control" maxlength="255"
                 placeholder="https://..."
                 value="<?= e($stall['imageUrl'] ?? '') ?>">
          <small style="color:#999;">建議使用 Unsplash 或其他免費圖庫的圖片網址</small>
        </div>

        <div class="form-group">
          <label class="form-label">狀態</label>
          <select name="status" class="form-control">
            <option value="active"   <?= $stall['status'] === 'active'   ? 'selected' : '' ?>>上架中</option>
            <option value="inactive" <?= $stall['status'] === 'inactive' ? 'selected' : '' ?>>下架</option>
          </select>
        </div>

        <button type="submit" class="btn">儲存</button>
        <a href="<?= base_url('vendor/stalls.php') ?>" class="btn btn-secondary">取消</a>
      </form>
    </div>
  </div>
</div>

<?php include __DIR__ . '/../includes/footer.php'; ?>
