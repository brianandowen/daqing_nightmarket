<?php
require_once __DIR__ . '/../includes/auth.php';
redirect(base_url('login.php?role=admin'));

if (current_admin()) redirect(base_url('admin/index.php'));

$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_check();
    $name = trim($_POST['adminName'] ?? '');
    $pwd  = $_POST['password'] ?? '';

    if ($name === '' || $pwd === '') {
        $error = '請輸入帳號與密碼';
    } else {
        $stmt = db()->prepare('SELECT * FROM Admin WHERE adminName = ?');
        $stmt->execute([$name]);
        $a = $stmt->fetch();

        // 明碼比對
        if ($a && $a['adminPassword'] === $pwd) {
            $_SESSION['admin_id'] = $a['adminId'];
            session_regenerate_id(true);
            redirect(base_url('admin/index.php'));
        } else {
            $error = '帳號或密碼錯誤';
        }
    }
}

include __DIR__ . '/../includes/header.php';
?>

<div class="form-card">
  <h1 style="text-align:center;margin-bottom:20px;">⚙️ 管理員登入</h1>

  <?php if ($error): ?>
    <div class="alert alert-error"><?= e($error) ?></div>
  <?php endif; ?>

  <form method="post">
    <input type="hidden" name="csrf_token" value="<?= e(csrf_token()) ?>">

    <div class="form-group">
      <label class="form-label">管理員帳號</label>
      <input type="text" name="adminName" class="form-control" required
             value="<?= e($_POST['adminName'] ?? '') ?>">
    </div>

    <div class="form-group">
      <label class="form-label">密碼</label>
      <input type="password" name="password" class="form-control" required>
    </div>

    <button type="submit" class="btn btn-block">登入</button>

    <p class="text-center mt-2" style="font-size:13px;color:#999;">
      預設帳號：admin / admin123
    </p>
  </form>
</div>

<?php include __DIR__ . '/../includes/footer.php'; ?>
