<?php
require_once __DIR__ . '/includes/auth.php';
$page_title = '登入';

// 已登入則導回首頁
if (current_user())   redirect(base_url('index.php'));
if (current_vendor()) redirect(base_url('vendor/dashboard.php'));
if (current_admin())  redirect(base_url('admin/index.php'));

// 從 URL 取得目前選擇的身份（預設 user）
$role = $_GET['role'] ?? 'user';
if (!in_array($role, ['user', 'vendor', 'admin'], true)) {
    $role = 'user';
}

$error = '';

// 商家被退回時帶 ?err=pending
if (($_GET['err'] ?? '') === 'pending') {
    $error = '您的商家帳號尚未通過審核，請聯絡管理員。';
    $role = 'vendor';
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_check();
    $role     = $_POST['role'] ?? 'user';
    $account  = trim($_POST['account'] ?? '');  // email 或管理員帳號
    $password = $_POST['password'] ?? '';

    if ($account === '' || $password === '') {
        $error = '請輸入帳號與密碼';
    } else {
        if ($role === 'user') {
            // ───── 一般使用者登入 ─────
            $stmt = db()->prepare('SELECT * FROM `User` WHERE userEmail = ?');
            $stmt->execute([$account]);
            $u = $stmt->fetch();
            if ($u && $u['userPassword'] === $password) {
                $_SESSION['user_id'] = $u['userId'];
                session_regenerate_id(true);
                redirect(base_url('index.php'));
            } else {
                $error = '電子郵件或密碼錯誤';
            }

        } elseif ($role === 'vendor') {
            // ───── 商家登入 ─────
            $stmt = db()->prepare('SELECT * FROM Vendor WHERE vendorEmail = ?');
            $stmt->execute([$account]);
            $v = $stmt->fetch();
            if ($v && $v['vendorPassword'] === $password) {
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

        } elseif ($role === 'admin') {
            // ───── 管理員登入 ─────
            $stmt = db()->prepare('SELECT * FROM Admin WHERE adminName = ?');
            $stmt->execute([$account]);
            $a = $stmt->fetch();
            if ($a && $a['adminPassword'] === $password) {
                $_SESSION['admin_id'] = $a['adminId'];
                session_regenerate_id(true);
                redirect(base_url('admin/index.php'));
            } else {
                $error = '帳號或密碼錯誤';
            }
        }
    }
}

include __DIR__ . '/includes/header.php';
?>

<div class="form-card">
  <!-- 身份切換分頁 -->
  <div style="display:flex;gap:0;border-bottom:2px solid var(--border);margin-bottom:20px;">
    <a href="?role=user"
       style="flex:1;padding:12px;text-align:center;text-decoration:none;
              <?= $role === 'user' ? 'border-bottom:3px solid var(--primary);color:var(--primary);font-weight:bold;margin-bottom:-2px;' : 'color:#999;' ?>">
      👤 使用者
    </a>
    <a href="?role=vendor"
       style="flex:1;padding:12px;text-align:center;text-decoration:none;
              <?= $role === 'vendor' ? 'border-bottom:3px solid var(--primary);color:var(--primary);font-weight:bold;margin-bottom:-2px;' : 'color:#999;' ?>">
      🏪 商家
    </a>
    <a href="?role=admin"
       style="flex:1;padding:12px;text-align:center;text-decoration:none;
              <?= $role === 'admin' ? 'border-bottom:3px solid var(--primary);color:var(--primary);font-weight:bold;margin-bottom:-2px;' : 'color:#999;' ?>">
      ⚙️ 管理員
    </a>
  </div>

  <h1 style="text-align:center;margin-bottom:20px;">
    <?php
      if ($role === 'user')   echo '👤 使用者登入';
      if ($role === 'vendor') echo '🏪 商家登入';
      if ($role === 'admin')  echo '⚙️ 管理員登入';
    ?>
  </h1>

  <?php if ($error): ?>
    <div class="alert alert-error"><?= e($error) ?></div>
  <?php endif; ?>

  <form method="post">
    <input type="hidden" name="csrf_token" value="<?= e(csrf_token()) ?>">
    <input type="hidden" name="role" value="<?= e($role) ?>">

    <div class="form-group">
      <label class="form-label">
        <?= $role === 'admin' ? '管理員帳號' : '電子郵件' ?>
      </label>
      <input type="<?= $role === 'admin' ? 'text' : 'email' ?>"
             name="account" class="form-control" required
             value="<?= e($_POST['account'] ?? '') ?>">
    </div>

    <div class="form-group">
      <label class="form-label">密碼</label>
      <input type="password" name="password" class="form-control" required>
    </div>

    <button type="submit" class="btn btn-block">登入</button>

    <?php if ($role === 'user'): ?>
      <p class="text-center mt-2" style="font-size:14px;">
        還沒有帳號？<a href="<?= base_url('register.php') ?>">立刻註冊</a>
      </p>
      <p class="text-center" style="font-size:13px;color:#999;">
        測試帳號：user@test.com / user123
      </p>
    <?php elseif ($role === 'vendor'): ?>
      <p class="text-center mt-2" style="font-size:14px;">
        還沒有商家帳號？<a href="<?= base_url('vendor/register.php') ?>">申請商家帳號</a>
      </p>
      <p class="text-center" style="font-size:13px;color:#999;">
        測試帳號：vendor1@test.com / vendor123
      </p>
    <?php else: ?>
      <p class="text-center" style="font-size:13px;color:#999;">
        預設帳號：admin / admin123
      </p>
    <?php endif; ?>
  </form>
</div>

<?php include __DIR__ . '/includes/footer.php'; ?>