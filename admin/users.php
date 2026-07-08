<?php
require_once __DIR__ . '/../includes/auth.php';
$page_title = '使用者管理';
$admin = require_admin();

// 處理刪除
if (($_GET['delete'] ?? '') !== '') {
    $delId = (int)$_GET['delete'];
    $stmt = db()->prepare('DELETE FROM `User` WHERE userId = ?');
    $stmt->execute([$delId]);
    redirect(base_url('admin/users.php?msg=deleted'));
}

$keyword = trim($_GET['q'] ?? '');

$sql = "
    SELECT u.*,
           (SELECT COUNT(*) FROM Comment c   WHERE c.userId = u.userId) AS comment_count,
           (SELECT COUNT(*) FROM Favorite f  WHERE f.userId = u.userId) AS favorite_count
    FROM `User` u
";
$params = [];
if ($keyword !== '') {
    $sql .= ' WHERE u.userName LIKE :kw OR u.userEmail LIKE :kw';
    $params[':kw'] = '%' . $keyword . '%';
}
$sql .= ' ORDER BY u.userId DESC';

$stmt = db()->prepare($sql);
$stmt->execute($params);
$users = $stmt->fetchAll();

$msg = $_GET['msg'] ?? '';

include __DIR__ . '/../includes/header.php';
?>

<div class="layout-sidebar">
  <?php include __DIR__ . '/_sidebar.php'; ?>

  <div>
    <h1 class="page-title">👤 使用者管理</h1>

    <?php if ($msg === 'deleted'): ?>
      <div class="alert alert-success">使用者已刪除</div>
    <?php endif; ?>

    <form class="filter-bar" method="get">
      <input type="text" name="q" class="search-input" placeholder="搜尋名稱或 Email..."
             value="<?= e($keyword) ?>">
      <button type="submit" class="btn btn-sm">🔍 搜尋</button>
      <?php if ($keyword !== ''): ?>
        <a href="<?= base_url('admin/users.php') ?>" class="btn btn-sm btn-secondary">清除</a>
      <?php endif; ?>
    </form>

    <p class="text-muted mb-2">共 <?= count($users) ?> 位使用者</p>

    <?php if (empty($users)): ?>
      <div class="empty-state">
        <div class="empty-state-icon">👤</div>
        <p>無符合條件的使用者</p>
      </div>
    <?php else: ?>
      <table class="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>名稱</th>
            <th>Email</th>
            <th>角色</th>
            <th>評論 / 收藏</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <?php foreach ($users as $u): ?>
          <tr>
            <td><?= (int)$u['userId'] ?></td>
            <td><strong><?= e($u['userName']) ?></strong></td>
            <td style="font-size:13px;"><?= e($u['userEmail']) ?></td>
            <td><span class="badge"><?= e($u['userRole']) ?></span></td>
            <td>💬 <?= (int)$u['comment_count'] ?> / ❤️ <?= (int)$u['favorite_count'] ?></td>
            <td>
              <a href="?delete=<?= $u['userId'] ?>" class="btn btn-sm btn-danger"
                 onclick="return confirm('確定刪除此使用者？該使用者的所有評論與收藏會一起刪除！');">刪除</a>
            </td>
          </tr>
          <?php endforeach; ?>
        </tbody>
      </table>
    <?php endif; ?>
  </div>
</div>

<?php include __DIR__ . '/../includes/footer.php'; ?>
