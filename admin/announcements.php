<?php
require_once __DIR__ . '/../includes/auth.php';
$page_title = '公告管理';
$admin = require_admin();

// 處理刪除
if (($_GET['delete'] ?? '') !== '') {
    $delId = (int)$_GET['delete'];
    $stmt = db()->prepare('DELETE FROM Announcement WHERE announceId = ?');
    $stmt->execute([$delId]);
    redirect(base_url('admin/announcements.php?msg=deleted'));
}

$error = '';

// 處理新增 / 編輯
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_check();
    $editId  = (int)($_POST['editId'] ?? 0);
    $title   = trim($_POST['title'] ?? '');
    $content = trim($_POST['content'] ?? '');

    if ($title === '' || $content === '') {
        $error = '標題與內容為必填';
    } elseif (mb_strlen($title) > 50) {
        $error = '標題不可超過 50 字';
    } elseif (mb_strlen($content) > 500) {
        $error = '內容不可超過 500 字';
    } else {
        if ($editId > 0) {
            $stmt = db()->prepare('UPDATE Announcement SET title = ?, content = ? WHERE announceId = ?');
            $stmt->execute([$title, $content, $editId]);
        } else {
            $stmt = db()->prepare('INSERT INTO Announcement (title, content) VALUES (?, ?)');
            $stmt->execute([$title, $content]);
        }
        redirect(base_url('admin/announcements.php?msg=saved'));
    }
}

// 編輯模式
$editing = null;
if (($_GET['edit'] ?? '') !== '') {
    $stmt = db()->prepare('SELECT * FROM Announcement WHERE announceId = ?');
    $stmt->execute([(int)$_GET['edit']]);
    $editing = $stmt->fetch() ?: null;
}

// 列表
$announcements = db()->query('SELECT * FROM Announcement ORDER BY publishDate DESC')->fetchAll();

$msg = $_GET['msg'] ?? '';

include __DIR__ . '/../includes/header.php';
?>

<div class="layout-sidebar">
  <?php include __DIR__ . '/_sidebar.php'; ?>

  <div>
    <h1 class="page-title">📢 公告管理</h1>

    <?php if ($msg === 'deleted'): ?>
      <div class="alert alert-success">公告已刪除</div>
    <?php elseif ($msg === 'saved'): ?>
      <div class="alert alert-success">公告已儲存</div>
    <?php endif; ?>

    <?php if ($error): ?>
      <div class="alert alert-error"><?= e($error) ?></div>
    <?php endif; ?>

    <!-- 新增 / 編輯表單 -->
    <div class="form-card" style="max-width:none;margin:0 0 24px 0;">
      <h2 style="margin-bottom:12px;font-size:18px;">
        <?= $editing ? '✏️ 編輯公告' : '➕ 新增公告' ?>
      </h2>
      <form method="post">
        <input type="hidden" name="csrf_token" value="<?= e(csrf_token()) ?>">
        <input type="hidden" name="editId" value="<?= $editing['announceId'] ?? 0 ?>">

        <div class="form-group">
          <label class="form-label">標題 *</label>
          <input type="text" name="title" class="form-control" required maxlength="50"
                 value="<?= e($editing['title'] ?? ($_POST['title'] ?? '')) ?>">
        </div>

        <div class="form-group">
          <label class="form-label">內容 *</label>
          <textarea name="content" class="form-control" rows="4" required maxlength="500"><?= e($editing['content'] ?? ($_POST['content'] ?? '')) ?></textarea>
        </div>

        <button type="submit" class="btn">
          <?= $editing ? '更新' : '新增' ?>
        </button>
        <?php if ($editing): ?>
          <a href="<?= base_url('admin/announcements.php') ?>" class="btn btn-secondary">取消</a>
        <?php endif; ?>
      </form>
    </div>

    <!-- 列表 -->
    <h2 class="section-title">公告列表（<?= count($announcements) ?> 則）</h2>

    <?php if (empty($announcements)): ?>
      <div class="empty-state">
        <div class="empty-state-icon">📢</div>
        <p>尚無公告</p>
      </div>
    <?php else: ?>
      <table class="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>標題</th>
            <th>內容</th>
            <th>發布時間</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <?php foreach ($announcements as $a): ?>
          <tr>
            <td><?= (int)$a['announceId'] ?></td>
            <td><strong><?= e($a['title']) ?></strong></td>
            <td style="font-size:13px;color:#666;">
              <?= e(mb_substr($a['content'], 0, 50)) ?><?= mb_strlen($a['content']) > 50 ? '...' : '' ?>
            </td>
            <td style="font-size:13px;"><?= e($a['publishDate']) ?></td>
            <td>
              <div class="actions">
                <a href="?edit=<?= $a['announceId'] ?>" class="btn btn-sm">編輯</a>
                <a href="?delete=<?= $a['announceId'] ?>" class="btn btn-sm btn-danger"
                   onclick="return confirm('確定刪除此公告？');">刪除</a>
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
