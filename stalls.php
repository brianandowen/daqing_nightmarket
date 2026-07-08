<?php
require_once __DIR__ . '/includes/auth.php';
$page_title = '攤位列表';

$category = trim($_GET['category'] ?? '');
$keyword  = trim($_GET['q'] ?? '');

$sql = "
    SELECT s.*, v.vendorName,
           (SELECT COUNT(*) FROM Comment c WHERE c.stallId = s.stallId) AS comment_count,
           (SELECT ROUND(AVG(rating),1) FROM Comment c WHERE c.stallId = s.stallId) AS avg_rating
    FROM Stall s
    JOIN Vendor v ON v.vendorId = s.vendorId
    WHERE s.status = 'active'
";
$params = [];
if ($category !== '') {
    $sql .= ' AND s.category = :cat';
    $params[':cat'] = $category;
}
if ($keyword !== '') {
    $sql .= ' AND (s.stallName LIKE :kw OR s.description LIKE :kw)';
    $params[':kw'] = '%' . $keyword . '%';
}
$sql .= ' ORDER BY s.stallId DESC';

$stmt = db()->prepare($sql);
$stmt->execute($params);
$stalls = $stmt->fetchAll();

$categories = ['炸物','飲料','小吃','甜點','燒烤','湯品','滷味','海鮮','素食','異國料理'];

include __DIR__ . '/includes/header.php';
?>

<h1 class="page-title">🍜 攤位列表</h1>

<form class="filter-bar" method="get" action="<?= base_url('stalls.php') ?>">
  <input type="text" name="q" class="search-input" placeholder="搜尋攤位名稱..."
         value="<?= e($keyword) ?>">
  <?php if ($category !== ''): ?>
    <input type="hidden" name="category" value="<?= e($category) ?>">
  <?php endif; ?>
  <button type="submit" class="btn btn-sm">🔍 搜尋</button>
</form>

<div class="filter-bar">
  <a href="<?= base_url('stalls.php') ?>"
     class="filter-tag <?= $category === '' ? 'active' : '' ?>">全部</a>
  <?php foreach ($categories as $cat): ?>
    <a href="<?= base_url('stalls.php?category=' . urlencode($cat)) ?>"
       class="filter-tag <?= $category === $cat ? 'active' : '' ?>"><?= e($cat) ?></a>
  <?php endforeach; ?>
</div>

<p class="text-muted mb-2">共 <?= count($stalls) ?> 個攤位</p>

<?php if (empty($stalls)): ?>
  <div class="empty-state">
    <div class="empty-state-icon">😅</div>
    <p>找不到符合條件的攤位</p>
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
            <?php else: ?>
              <span style="margin-left:8px;color:#aaa;">尚無評論</span>
            <?php endif; ?>
          </div>
          <p class="card-desc">
            <?= e(mb_substr($s['description'] ?? '', 0, 50)) ?><?= mb_strlen($s['description'] ?? '') > 50 ? '...' : '' ?>
          </p>
          <p class="card-meta" style="margin-top:8px;">🕒 <?= e($s['openTime'] ?? '—') ?></p>
        </div>
      </div>
    </a>
  <?php endforeach; ?>
</div>
<?php endif; ?>

<?php include __DIR__ . '/includes/footer.php'; ?>
