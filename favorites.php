<?php
require_once __DIR__ . '/includes/auth.php';
$page_title = '我的收藏';

$user = require_user();

$stmt = db()->prepare("
    SELECT s.*, v.vendorName, f.favoriteId,
           (SELECT COUNT(*) FROM Comment c WHERE c.stallId = s.stallId) AS comment_count,
           (SELECT ROUND(AVG(rating),1) FROM Comment c WHERE c.stallId = s.stallId) AS avg_rating
    FROM Favorite f
    JOIN Stall s   ON s.stallId = f.stallId
    JOIN Vendor v  ON v.vendorId = s.vendorId
    WHERE f.userId = ?
    ORDER BY f.favoriteId DESC
");
$stmt->execute([$user['userId']]);
$stalls = $stmt->fetchAll();

include __DIR__ . '/includes/header.php';
?>

<h1 class="page-title">❤️ 我的收藏</h1>
<p class="text-muted mb-2">共 <?= count($stalls) ?> 個攤位</p>

<?php if (empty($stalls)): ?>
  <div class="empty-state">
    <div class="empty-state-icon">💔</div>
    <p>你還沒有收藏任何攤位</p>
    <a href="<?= base_url('stalls.php') ?>" class="btn mt-2">去逛逛攤位 →</a>
  </div>
<?php else: ?>
<div class="card-grid">
  <?php foreach ($stalls as $s): ?>
    <a href="<?= base_url('stall.php?id=' . $s['stallId']) ?>" style="color:inherit;">
      <div class="card">
        <?php if (!empty($s['imageUrl'])): ?>
          <img class="card-img" src="<?= e($s['imageUrl']) ?>" alt="<?= e($s['stallName']) ?>">
        <?php else: ?>
          <div class="card-img-placeholder">🍜</div>
        <?php endif; ?>
        <div class="card-body">
          <div class="card-title"><?= e($s['stallName']) ?></div>
          <div class="card-meta">
            <span class="badge"><?= e($s['category']) ?></span>
            <?php if ($s['avg_rating']): ?>
              <span style="margin-left:8px;">⭐ <?= e($s['avg_rating']) ?> (<?= (int)$s['comment_count'] ?>)</span>
            <?php endif; ?>
          </div>
          <p class="card-desc"><?= e(mb_substr($s['description'] ?? '', 0, 50)) ?></p>
        </div>
      </div>
    </a>
  <?php endforeach; ?>
</div>
<?php endif; ?>

<?php include __DIR__ . '/includes/footer.php'; ?>
