<?php
require_once __DIR__ . '/../includes/auth.php';
$page_title = '商家申請';

if (current_vendor()) redirect(base_url('vendor/dashboard.php'));

$error   = '';
$success = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_check();
    $vendorName = trim($_POST['vendorName'] ?? '');
    $email      = trim($_POST['email'] ?? '');
    $phone      = trim($_POST['phone'] ?? '');
    $pwd        = $_POST['password'] ?? '';
    $pwd2       = $_POST['password2'] ?? '';

    if ($vendorName === '' || $email === '' || $pwd === '') {
        $error = '請填寫所有必填欄位';
    } elseif (mb_strlen($vendorName) > 20) {
        $error = '商家名稱不可超過 20 字';
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $error = '電子郵件格式不正確';
    } elseif (mb_strlen($pwd) < 6) {
        $error = '密碼至少需 6 個字元';
    } elseif ($pwd !== $pwd2) {
        $error = '兩次輸入的密碼不一致';
    } else {
        $stmt = db()->prepare('SELECT 1 FROM Vendor WHERE vendorEmail = ?');
        $stmt->execute([$email]);
        if ($stmt->fetchColumn()) {
            $error = '此電子郵件已被使用';
        } else {
            // 明碼存入，狀態預設 pending
            $stmt = db()->prepare(
                'INSERT INTO Vendor (vendorName, vendorPhone, vendorStatus, vendorEmail, vendorPassword)
                 VALUES (?, ?, ?, ?, ?)'
            );
            $stmt->execute([$vendorName, $phone, 'pending', $email, $pwd]);
            $success = '申請成功！請等待管理員審核通過後即可登入。';
        }
    }
}

include __DIR__ . '/../includes/header.php';
?>

<div class="form-card">
  <h1 style="text-align:center;margin-bottom:20px;">🏪 申請商家帳號</h1>

  <?php if ($error): ?>
    <div class="alert alert-error"><?= e($error) ?></div>
  <?php endif; ?>
  <?php if ($success): ?>
    <div class="alert alert-success"><?= e($success) ?></div>
    <a href="<?= base_url('vendor/login.php') ?>" class="btn btn-block">前往商家登入</a>
  <?php else: ?>

  <form method="post">
    <input type="hidden" name="csrf_token" value="<?= e(csrf_token()) ?>">

    <div class="form-group">
      <label class="form-label">商家名稱</label>
      <input type="text" name="vendorName" class="form-control" required maxlength="20"
             value="<?= e($_POST['vendorName'] ?? '') ?>">
    </div>

    <div class="form-group">
      <label class="form-label">電子郵件</label>
      <input type="email" name="email" class="form-control" required
             value="<?= e($_POST['email'] ?? '') ?>">
    </div>

    <div class="form-group">
      <label class="form-label">聯絡電話</label>
      <input type="text" name="phone" class="form-control" maxlength="50"
             value="<?= e($_POST['phone'] ?? '') ?>">
    </div>

    <div class="form-group">
      <label class="form-label">密碼（至少 6 字元）</label>
      <input type="password" name="password" class="form-control" required minlength="6">
    </div>

    <div class="form-group">
      <label class="form-label">確認密碼</label>
      <input type="password" name="password2" class="form-control" required minlength="6">
    </div>

    <button type="submit" class="btn btn-block">申請</button>

    <p class="text-center mt-2" style="font-size:14px;">
      已有帳號？<a href="<?= base_url('vendor/login.php') ?>">登入</a>
    </p>
    <p class="text-center" style="font-size:13px;color:#999;">
      ⚠️ 申請後需等待管理員審核才可登入
    </p>
  </form>
  <?php endif; ?>
</div>

<?php include __DIR__ . '/../includes/footer.php'; ?>
