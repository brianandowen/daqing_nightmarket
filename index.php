<?php
require_once __DIR__ . '/includes/auth.php';
$page_title = '首頁';

// 取最新 5 則公告
$announcements = db()->query(
    'SELECT * FROM Announcement ORDER BY publishDate DESC LIMIT 5'
)->fetchAll();

// 取人氣攤位（依評論數排序，最多 6 個）
$stalls = db()->query("
    SELECT s.*, v.vendorName,
           (SELECT COUNT(*) FROM Comment c WHERE c.stallId = s.stallId) AS comment_count,
           (SELECT ROUND(AVG(rating),1) FROM Comment c WHERE c.stallId = s.stallId) AS avg_rating
    FROM Stall s
    JOIN Vendor v ON v.vendorId = s.vendorId
    WHERE s.status = 'active'
    ORDER BY comment_count DESC, s.stallId DESC
    LIMIT 6
")->fetchAll();

// 類別清單
$categories = ['炸物','飲料','小吃','甜點','燒烤','湯品','滷味','海鮮','素食','異國料理'];

include __DIR__ . '/includes/header.php';
?>

<h1 class="page-title">🏮 歡迎來到大慶夜市</h1>
<p class="text-muted mb-2">探索台中南區最有人氣的夜市美食，找到屬於你的口袋名單。</p>

<!-- 公告區 -->
<div class="announcement-list">
  <h2 class="section-title" style="margin-top:0">📢 最新公告</h2>
  <?php if (empty($announcements)): ?>
    <p class="text-muted">目前沒有公告</p>
  <?php else: foreach ($announcements as $a): ?>
    <div class="announcement-item">
      <div class="announcement-title"><?= e($a['title']) ?></div>
      <p style="font-size:14px;color:#636e72;margin:4px 0;"><?= e($a['content']) ?></p>
      <div class="announcement-date"><?= e($a['publishDate']) ?></div>
    </div>
  <?php endforeach; endif; ?>
</div>

<!-- 類別導覽 -->
<h2 class="section-title">🍽️ 類別導覽</h2>
<div class="filter-bar">
  <?php foreach ($categories as $cat): ?>
    <a href="<?= base_url('stalls.php?category=' . urlencode($cat)) ?>" class="filter-tag">
      <?= e($cat) ?>
    </a>
  <?php endforeach; ?>
</div>

<!-- 人氣攤位 -->
<h2 class="section-title">🔥 人氣攤位</h2>
<?php if (empty($stalls)): ?>
  <p class="text-muted">目前沒有上架的攤位</p>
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
          <p class="card-desc"><?= e(mb_substr($s['description'] ?? '', 0, 40)) ?><?= mb_strlen($s['description'] ?? '') > 40 ? '...' : '' ?></p>
          <p class="card-meta" style="margin-top:8px;">🕒 <?= e($s['openTime'] ?? '—') ?></p>
        </div>
      </div>
    </a>
  <?php endforeach; ?>
</div>
<?php endif; ?>

<div class="text-center mt-2">
  <a href="<?= base_url('stalls.php') ?>" class="btn">查看所有攤位 →</a>
</div>

<?php include __DIR__ . '/includes/footer.php'; ?>
