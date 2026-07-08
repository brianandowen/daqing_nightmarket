<?php
require_once __DIR__ . '/includes/auth.php';
$page_title = '使用者註冊';

if (current_user()) redirect(base_url('index.php'));

$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_check();
    $userName = trim($_POST['userName'] ?? '');
    $email    = trim($_POST['email'] ?? '');
    $pwd      = $_POST['password'] ?? '';
    $pwd2     = $_POST['password2'] ?? '';

    if ($userName === '' || $email === '' || $pwd === '') {
        $error = '請填寫所有必填欄位';
    } elseif (mb_strlen($userName) > 20) {
        $error = '使用者名稱不可超過 20 字';
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $error = '電子郵件格式不正確';
    } elseif (mb_strlen($pwd) < 6) {
        $error = '密碼至少需 6 個字元';
    } elseif ($pwd !== $pwd2) {
        $error = '兩次輸入的密碼不一致';
    } else {
        // 檢查信箱是否被使用
        $stmt = db()->prepare('SELECT 1 FROM `User` WHERE userEmail = ?');
        $stmt->execute([$email]);
        if ($stmt->fetchColumn()) {
            $error = '此電子郵件已被註冊';
        } else {
            $stmt = db()->prepare(
    'INSERT INTO `User` (userName, userEmail, userPassword, userRole)
     VALUES (?, ?, ?, ?)'
);
$stmt->execute([$userName, $email, $pwd, 'user']);
            $_SESSION['user_id'] = (int)db()->lastInsertId();
            session_regenerate_id(true);
            redirect(base_url('index.php'));
        }
    }
}

include __DIR__ . '/includes/header.php';
?>

<div class="form-card">
  <h1 style="text-align:center;margin-bottom:20px;">📝 使用者註冊</h1>

  <?php if ($error): ?>
    <div class="alert alert-error"><?= e($error) ?></div>
  <?php endif; ?>

  <form method="post">
    <input type="hidden" name="csrf_token" value="<?= e(csrf_token()) ?>">

    <div class="form-group">
      <label class="form-label">使用者名稱</label>
      <input type="text" name="userName" class="form-control" required maxlength="20"
             value="<?= e($_POST['userName'] ?? '') ?>">
    </div>

    <div class="form-group">
      <label class="form-label">電子郵件</label>
      <input type="email" name="email" class="form-control" required
             value="<?= e($_POST['email'] ?? '') ?>">
    </div>

    <div class="form-group">
      <label class="form-label">密碼（至少 6 字元）</label>
      <input type="password" name="password" class="form-control" required minlength="6">
    </div>

    <div class="form-group">
      <label class="form-label">確認密碼</label>
      <input type="password" name="password2" class="form-control" required minlength="6">
    </div>

    <button type="submit" class="btn btn-block">註冊</button>

    <p class="text-center mt-2" style="font-size:14px;">
      已有帳號？<a href="<?= base_url('login.php') ?>">立刻登入</a>
    </p>
  </form>
</div>

<?php include __DIR__ . '/includes/footer.php'; ?>
