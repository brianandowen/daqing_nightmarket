<?php
require_once __DIR__ . '/../includes/auth.php';
$page_title = '評論回覆';
$vendor = require_vendor();

// 處理回覆 POST
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_check();
    $commentId = (int)($_POST['commentId'] ?? 0);
    $reply     = trim($_POST['reply'] ?? '');

    if (mb_strlen($reply) > 300) {
        $reply = mb_substr($reply, 0, 300);
    }

    // 確認此評論的攤位屬於此商家
    $stmt = db()->prepare("
        UPDATE Comment c
        JOIN Stall s ON s.stallId = c.stallId
        SET c.reply = ?
        WHERE c.commentId = ? AND s.vendorId = ?
    ");
    $stmt->execute([$reply ?: null, $commentId, $vendor['vendorId']]);

    redirect(base_url('vendor/comments.php?msg=replied'));
}

// 篩選
$filter = $_GET['filter'] ?? 'all'; // all | unreplied | replied

$sql = "
    SELECT c.*, s.stallName, u.userName
    FROM Comment c
    JOIN Stall s   ON s.stallId = c.stallId
    JOIN `User` u  ON u.userId = c.userId
    WHERE s.vendorId = :vid
";
$params = [':vid' => $vendor['vendorId']];
if ($filter === 'unreplied') {
    $sql .= ' AND c.reply IS NULL';
} elseif ($filter === 'replied') {
    $sql .= ' AND c.reply IS NOT NULL';
}
$sql .= ' ORDER BY c.commentDate DESC';

$stmt = db()->prepare($sql);
$stmt->execute($params);
$comments = $stmt->fetchAll();

$msg = $_GET['msg'] ?? '';

include __DIR__ . '/../includes/header.php';
?>

<div class="layout-sidebar">
  <?php include __DIR__ . '/_sidebar.php'; ?>

  <div>
    <h1 class="page-title">💬 評論回覆</h1>

    <?php if ($msg === 'replied'): ?>
      <div class="alert alert-success">回覆已送出</div>
    <?php endif; ?>

    <div class="filter-bar">
      <a href="?filter=all"
         class="filter-tag <?= $filter === 'all' ? 'active' : '' ?>">全部</a>
      <a href="?filter=unreplied"
         class="filter-tag <?= $filter === 'unreplied' ? 'active' : '' ?>">未回覆</a>
      <a href="?filter=replied"
         class="filter-tag <?= $filter === 'replied' ? 'active' : '' ?>">已回覆</a>
    </div>

    <p class="text-muted mb-2">共 <?= count($comments) ?> 則評論</p>

    <?php if (empty($comments)): ?>
      <div class="empty-state">
        <div class="empty-state-icon">💬</div>
        <p>沒有符合條件的評論</p>
      </div>
    <?php else: foreach ($comments as $c): ?>
      <div class="comment">
        <div class="comment-header">
          <span>
            <strong><?= e($c['userName']) ?></strong>
            ・<span class="badge"><?= e($c['stallName']) ?></span>
          </span>
          <span><?= e($c['commentDate']) ?></span>
        </div>
        <div class="comment-rating"><?= str_repeat('★', (int)$c['rating']) ?><?= str_repeat('☆', 5 - (int)$c['rating']) ?></div>
        <p style="margin-top:6px;"><?= e($c['content'] ?? '（無文字內容）') ?></p>

        <form method="post" style="margin-top:12px;">
          <input type="hidden" name="csrf_token" value="<?= e(csrf_token()) ?>">
          <input type="hidden" name="commentId" value="<?= (int)$c['commentId'] ?>">
          <textarea name="reply" class="form-control" rows="2" maxlength="300"
                    placeholder="輸入回覆內容..."><?= e($c['reply'] ?? '') ?></textarea>
          <div style="margin-top:6px;">
            <button type="submit" class="btn btn-sm">
              <?= $c['reply'] ? '更新回覆' : '送出回覆' ?>
            </button>
            <?php if ($c['reply']): ?>
              <button type="submit" name="reply" value="" class="btn btn-sm btn-secondary"
                      onclick="this.form.reply.value='';return confirm('確定刪除此回覆？');">
                刪除回覆
              </button>
            <?php endif; ?>
          </div>
        </form>
      </div>
    <?php endforeach; endif; ?>
  </div>
</div>

<?php include __DIR__ . '/../includes/footer.php'; ?>
