<?php
require_once __DIR__ . '/includes/auth.php';

$stallId = (int)($_GET['id'] ?? 0);
if ($stallId <= 0) redirect(base_url('stalls.php'));

// 攤位資訊
$stmt = db()->prepare("
    SELECT s.*, v.vendorName,
           (SELECT COUNT(*) FROM Comment c WHERE c.stallId = s.stallId) AS comment_count,
           (SELECT ROUND(AVG(rating),1) FROM Comment c WHERE c.stallId = s.stallId) AS avg_rating
    FROM Stall s
    JOIN Vendor v ON v.vendorId = s.vendorId
    WHERE s.stallId = ?
");
$stmt->execute([$stallId]);
$stall = $stmt->fetch();
if (!$stall) {
    http_response_code(404);
    $page_title = '找不到攤位';
    include __DIR__ . '/includes/header.php';
    echo '<div class="empty-state"><div class="empty-state-icon">😢</div><p>找不到此攤位</p>';
    echo '<a href="' . base_url('stalls.php') . '" class="btn mt-2">返回攤位列表</a></div>';
    include __DIR__ . '/includes/footer.php';
    exit;
}

$page_title = $stall['stallName'];

// 商品
$stmt = db()->prepare('SELECT * FROM Product WHERE stallId = ? ORDER BY productId');
$stmt->execute([$stallId]);
$products = $stmt->fetchAll();

// 評論（含使用者名稱）
$stmt = db()->prepare("
    SELECT c.*, u.userName
    FROM Comment c
    JOIN `User` u ON u.userId = c.userId
    WHERE c.stallId = ?
    ORDER BY c.commentDate DESC
");
$stmt->execute([$stallId]);
$comments = $stmt->fetchAll();

// 是否已收藏
$is_fav = false;
$user = current_user();
if ($user) {
    $stmt = db()->prepare('SELECT 1 FROM Favorite WHERE userId = ? AND stallId = ?');
    $stmt->execute([$user['userId'], $stallId]);
    $is_fav = (bool)$stmt->fetchColumn();
}

include __DIR__ . '/includes/header.php';
?>

<a href="<?= base_url('stalls.php') ?>" class="btn btn-sm btn-secondary mb-2">← 返回列表</a>

<?php if (($_GET['err'] ?? '') === 'queue'): ?>
  <div class="alert alert-error">抽號失敗，請稍後再試一次。</div>
<?php endif; ?>

<div class="stall-hero">
  <?php if (!empty($stall['imageUrl'])): ?>
    <img class="stall-hero-img" src="<?= e($stall['imageUrl']) ?>" alt="<?= e($stall['stallName']) ?>">
  <?php else: ?>
    <div class="stall-hero-img-placeholder">🍜</div>
  <?php endif; ?>
  <div class="stall-hero-body">
    <h1 class="stall-hero-title"><?= e($stall['stallName']) ?></h1>
    <div class="stall-hero-meta">
      <span class="badge"><?= e($stall['category']) ?></span>
      <span style="margin-left:12px;">🕒 <?= e($stall['openTime'] ?? '—') ?></span>
      <span style="margin-left:12px;">👤 <?= e($stall['vendorName']) ?></span>
      <?php if ($stall['avg_rating']): ?>
        <span style="margin-left:12px;">⭐ <?= e($stall['avg_rating']) ?> / 5（<?= (int)$stall['comment_count'] ?> 則評論）</span>
      <?php endif; ?>
    </div>
    <p style="margin:12px 0;color:#444;line-height:1.7;">
      <?= e($stall['description'] ?? '此攤位尚未提供描述') ?>
    </p>

    <?php if ($user): ?>
      <form method="post" action="<?= base_url('favorite.php') ?>" style="display:inline;">
        <input type="hidden" name="csrf_token" value="<?= e(csrf_token()) ?>">
        <input type="hidden" name="stallId" value="<?= $stallId ?>">
        <button type="submit" class="btn <?= $is_fav ? 'btn-secondary' : '' ?>">
          <?= $is_fav ? '💔 取消收藏' : '❤️ 加入收藏' ?>
        </button>
      </form>
      <form method="post" action="<?= base_url('queue.php') ?>" style="display:inline;">
        <input type="hidden" name="csrf_token" value="<?= e(csrf_token()) ?>">
        <input type="hidden" name="stallId" value="<?= $stallId ?>">
        <button type="submit" class="btn btn-success">🎫 線上抽號排隊</button>
      </form>
    <?php else: ?>
      <a href="<?= base_url('login.php') ?>" class="btn btn-secondary">登入後可收藏</a>
      <a href="<?= base_url('login.php') ?>" class="btn btn-secondary">登入後可線上排隊</a>
    <?php endif; ?>
  </div>
</div>

<?php if (!empty($stall['mapZone']) && !empty($stall['mapPosition'])): ?>
<!-- 攤位位置示意 -->
<div class="stall-location-card">
  <div class="loc-header">
    <span class="loc-icon">📍</span>
    <div>
      <h3 class="loc-title">攤位位置</h3>
      <p class="loc-subtitle"><?= e($stall['mapZone']) ?> 區　第 <?= (int)$stall['mapPosition'] ?> 號</p>
    </div>
  </div>
  <div class="loc-body">
    <!-- 迷你示意圖 -->
    <div class="mini-map">
      <?php
        $zone = $stall['mapZone'];
        $pos = (int)$stall['mapPosition'];
        $row = $pos <= 28 ? 'top' : 'bottom';
        $col = $pos <= 28 ? $pos : ($pos - 28);
        $totalCols = $pos <= 28 ? 28 : 27;
      ?>
      <div class="mini-zone-label <?= 'mini-zone-' . strtolower($zone) ?>"><?= e($zone) ?> 區</div>
      <div class="mini-row mini-row-top <?= $row === 'top' ? 'active-row' : '' ?>">
        <?php for ($c = 1; $c <= 28; $c++): ?>
          <span class="mini-cell <?= ($row === 'top' && $c === $col) ? 'mini-cell-target' : '' ?>"></span>
        <?php endfor; ?>
      </div>
      <div class="mini-aisle">→ 走道 →</div>
      <div class="mini-row mini-row-bottom <?= $row === 'bottom' ? 'active-row' : '' ?>">
        <?php for ($c = 1; $c <= 27; $c++): ?>
          <span class="mini-cell <?= ($row === 'bottom' && $c === $col) ? 'mini-cell-target' : '' ?>"></span>
        <?php endfor; ?>
      </div>
    </div>
    <!-- 文字說明 -->
    <div class="loc-instructions">
      <h4>🚶 怎麼走</h4>
      <?php
        $hint = '';
        if ($zone === 'A') $hint = '從夜市入口進入後，攤位就在 A 區';
        elseif ($zone === 'B') $hint = '從入口進入，沿主走道走到中段就會看到 B 區';
        else $hint = '從入口進入，穿過 A 區、B 區後即可抵達 C 區';

        if ($pos <= 28) {
          $hint .= '上排第 ' . $pos . ' 個位置';
        } else {
          $hint .= '下排第 ' . ($pos - 28) . ' 個位置';
        }
      ?>
      <p><?= e($hint) ?></p>
      <a href="<?= base_url('map.php?focus=' . $stallId) ?>" class="btn btn-sm">在地圖上查看 →</a>
    </div>
  </div>
</div>
<?php endif; ?>

<!-- 商品列表 -->
<h2 class="section-title">🍱 招牌商品</h2>
<?php if (empty($products)): ?>
  <p class="text-muted">尚未上架商品</p>
<?php else: ?>
<div class="card-grid">
  <?php foreach ($products as $p): ?>
    <div class="card">
      <?php if (!empty($p['imageUrl'])): ?>
        <img class="card-img" src="<?= e($p['imageUrl']) ?>" alt="<?= e($p['productName']) ?>">
      <?php else: ?>
        <div class="card-img-placeholder" style="height:140px;font-size:42px;">🍴</div>
      <?php endif; ?>
      <div class="card-body">
        <div class="card-title"><?= e($p['productName']) ?></div>
        <p class="card-desc"><?= e($p['productDesc'] ?? '') ?></p>
        <p style="margin-top:10px;font-size:20px;color:var(--primary);font-weight:bold;">
          NT$ <?= number_format($p['price']) ?>
        </p>
      </div>
    </div>
  <?php endforeach; ?>
</div>
<?php endif; ?>

<!-- 評論區 -->
<h2 class="section-title">💬 評論區（<?= count($comments) ?> 則）</h2>

<?php if ($user): ?>
  <form method="post" action="<?= base_url('comment.php') ?>" class="form-card" style="max-width:none;margin:0 0 20px 0;">
    <input type="hidden" name="csrf_token" value="<?= e(csrf_token()) ?>">
    <input type="hidden" name="stallId" value="<?= $stallId ?>">
    <div class="form-group">
      <label class="form-label">星等評分</label>
      <select name="rating" class="form-control" required>
        <option value="5">⭐⭐⭐⭐⭐ 非常滿意</option>
        <option value="4">⭐⭐⭐⭐ 還不錯</option>
        <option value="3">⭐⭐⭐ 普通</option>
        <option value="2">⭐⭐ 待加強</option>
        <option value="1">⭐ 不推薦</option>
      </select>
    </div>
    <div class="form-group">
      <label class="form-label">評論內容</label>
      <textarea name="content" class="form-control" rows="3" maxlength="200"
                placeholder="分享你的用餐體驗..."></textarea>
    </div>
    <button type="submit" class="btn">送出評論</button>
  </form>
<?php else: ?>
  <div class="alert alert-info">
    👉 <a href="<?= base_url('login.php') ?>">登入</a>後即可發表評論
  </div>
<?php endif; ?>

<?php if (empty($comments)): ?>
  <p class="text-muted">尚無評論，成為第一位評論者吧！</p>
<?php else: foreach ($comments as $c): ?>
  <div class="comment">
    <div class="comment-header">
      <span><strong><?= e($c['userName']) ?></strong></span>
      <span><?= e($c['commentDate']) ?></span>
    </div>
    <div class="comment-rating"><?= str_repeat('★', (int)$c['rating']) ?><?= str_repeat('☆', 5 - (int)$c['rating']) ?></div>
    <p style="margin-top:6px;"><?= e($c['content'] ?? '') ?></p>
    <?php if (!empty($c['reply'])): ?>
      <div class="comment-reply">
        <strong>🏪 商家回覆：</strong><br>
        <?= e($c['reply']) ?>
      </div>
    <?php endif; ?>
  </div>
<?php endforeach; endif; ?>

<?php include __DIR__ . '/includes/footer.php'; ?>
