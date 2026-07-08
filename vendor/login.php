<?php
require_once __DIR__ . '/../includes/auth.php';
redirect(base_url('login.php?role=vendor'));

if (current_vendor()) redirect(base_url('vendor/dashboard.php'));

$error = '';

// 帳號狀態為 pending 時的錯誤訊息（從 query 帶過來）
if (($_GET['err'] ?? '') === 'pending') {
    $error = '您的商家帳號尚未通過審核，請聯絡管理員。';
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_check();
    $email = trim($_POST['email'] ?? '');
    $pwd   = $_POST['password'] ?? '';

    if ($email === '' || $pwd === '') {
        $error = '請輸入電子郵件與密碼';
    } else {
        $stmt = db()->prepare('SELECT * FROM Vendor WHERE vendorEmail = ?');
        $stmt->execute([$email]);
        $v = $stmt->fetch();

        // 明碼比對
        if ($v && $v['vendorPassword'] === $pwd) {
            if ($v['vendorStatus'] !== 'active') {
                $error = '您的商家帳號尚未通過審核，請聯絡管理員。';
            } else {
                $_SESSION['vendor_id'] = $v['vendorId'];
                session_regenerate_id(true);
                redirect(base_url('vendor/dashboard.php'));
            }
        } else {
            $error = '電子郵件或密碼錯誤';
        }
    }
}

include __DIR__ . '/../includes/header.php';
?>

<div class="form-card">
  <h1 style="text-align:center;margin-bottom:20px;">🏪 商家登入</h1>

  <?php if ($error): ?>
    <div class="alert alert-error"><?= e($error) ?></div>
  <?php endif; ?>

  <form method="post">
    <input type="hidden" name="csrf_token" value="<?= e(csrf_token()) ?>">

    <div class="form-group">
      <label class="form-label">商家電子郵件</label>
      <input type="email" name="email" class="form-control" required
             value="<?= e($_POST['email'] ?? '') ?>">
    </div>

    <div class="form-group">
      <label class="form-label">密碼</label>
      <input type="password" name="password" class="form-control" required>
    </div>

    <button type="submit" class="btn btn-block">登入</button>

    <p class="text-center mt-2" style="font-size:14px;">
      還沒有商家帳號？<a href="<?= base_url('vendor/register.php') ?>">申請商家帳號</a>
    </p>
    <p class="text-center" style="font-size:13px;color:#999;">
      測試帳號：vendor1@test.com / vendor123
    </p>
  </form>
</div>

<?php include __DIR__ . '/../includes/footer.php'; ?>
