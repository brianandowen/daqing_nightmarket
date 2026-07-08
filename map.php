<?php
require_once __DIR__ . '/includes/auth.php';
$page_title = '夜市地圖';

$sql = "
    SELECT s.stallId, s.stallName, s.category, s.description, s.openTime,
           s.imageUrl, s.mapZone, s.mapPosition,
           v.vendorName,
           (SELECT COUNT(*) FROM Comment c WHERE c.stallId = s.stallId) AS comment_count,
           (SELECT ROUND(AVG(rating),1) FROM Comment c WHERE c.stallId = s.stallId) AS avg_rating
    FROM Stall s
    JOIN Vendor v ON v.vendorId = s.vendorId
    WHERE s.mapZone IS NOT NULL AND s.mapPosition IS NOT NULL
      AND s.status = 'active'
    ORDER BY s.mapZone, s.mapPosition
";
$stalls = db()->query($sql)->fetchAll();

$zones = ['A' => [], 'B' => [], 'C' => []];
foreach ($stalls as $st) {
    $zones[$st['mapZone']][(int)$st['mapPosition']] = $st;
}

$cat_icons = [
    '炸物' => '🍗', '飲料' => '🥤', '小吃' => '🍜', '甜點' => '🍰',
    '燒烤' => '🍢', '湯品' => '🍲', '滷味' => '🥩', '海鮮' => '🦐',
    '素食' => '🥗', '異國料理' => '🌮',
];

include __DIR__ . '/includes/header.php';
?>
<link rel="stylesheet" href="<?= base_url('assets/map.css') ?>">

<div class="map-page">
  <div class="map-header">
    <h1 class="map-title">🏮 大慶夜市平面圖</h1>
    <p class="map-subtitle">點擊任一攤位查看詳情，或使用下方導航功能規劃路線</p>
  </div>

  <!-- 導航搜尋條 -->
  <div class="nav-bar">
    <div class="nav-form">
      <div class="nav-field">
        <label>📍 我在</label>
        <input type="text" id="navFromInput" placeholder="例：A-32" maxlength="5">
      </div>
      <div class="nav-arrow">→</div>
      <div class="nav-field">
        <label>🎯 想去</label>
        <input type="text" id="navToInput" placeholder="例：B-25" maxlength="5">
      </div>
      <button class="btn nav-btn-go" onclick="handleNavForm()">出發</button>
      <button class="btn btn-secondary nav-btn-clear" onclick="clearNav()">清除</button>
    </div>
    <p class="nav-hint">💡 小提示：也可以直接點地圖上的攤位，從彈出卡片設為起點或終點</p>
  </div>

  <!-- 圖例 -->
  <div class="map-legend">
    <span class="legend-item"><span class="legend-dot" style="background:#C0392B"></span>A 區</span>
    <span class="legend-item"><span class="legend-dot" style="background:#C28800"></span>B 區</span>
    <span class="legend-item"><span class="legend-dot" style="background:#1C7293"></span>C 區</span>
    <span class="legend-item"><span class="legend-dot" style="background:#00b894"></span>起點</span>
    <span class="legend-item"><span class="legend-dot" style="background:#e84393"></span>終點</span>
    <span class="legend-item legend-empty"><span class="legend-dot legend-dot-empty"></span>招商中</span>
  </div>

  <!-- 地圖主體 -->
  <div class="map-viewport" id="mapViewport">
    <div class="map-container" id="mapContainer">

      <!-- SVG 導航圖層放在 container 內，跟著一起 scale，座標就用未縮放的內部座標 -->
      <svg id="navOverlay" class="nav-overlay"
           xmlns="http://www.w3.org/2000/svg"></svg>

      <?php foreach (['A','B','C'] as $zoneKey): ?>
        <?php
          $zoneClass = strtolower($zoneKey);
          $zoneTitles = ['A' => 'A 區　入口附近', 'B' => 'B 區　主要逛街區', 'C' => 'C 區　深處美食區'];
        ?>
        <div class="map-zone zone-<?= $zoneClass ?>" data-zone="<?= $zoneKey ?>">
          <div class="zone-label"><?= $zoneTitles[$zoneKey] ?></div>

          <!-- 上排（位置 1~28，分 5 組：6/6/5/6/5）-->
          <div class="zone-row zone-row-top">
            <?php
              // 上排分組：每組起訖位置
              $topGroups = [[1,6], [7,12], [13,17], [18,23], [24,28]];
              foreach ($topGroups as $gi => $group):
            ?>
              <div class="stall-group">
              <?php for ($i = $group[0]; $i <= $group[1]; $i++): ?>
                <?php
                  $stall = $zones[$zoneKey][$i] ?? null;
                  $icon  = $stall ? ($cat_icons[$stall['category']] ?? '🍴') : '';
                ?>
                <?php if ($stall): ?>
                  <div class="stall-cell stall-active"
                       data-stall-id="<?= (int)$stall['stallId'] ?>"
                       data-zone="<?= $zoneKey ?>"
                       data-pos="<?= $i ?>"
                       data-name="<?= e($stall['stallName']) ?>"
                       data-cat="<?= e($stall['category']) ?>"
                       data-desc="<?= e($stall['description']) ?>"
                       data-time="<?= e($stall['openTime']) ?>"
                       data-rating="<?= e($stall['avg_rating'] ?? '-') ?>"
                       data-comments="<?= (int)$stall['comment_count'] ?>"
                       data-vendor="<?= e($stall['vendorName']) ?>"
                       data-img="<?= e($stall['imageUrl']) ?>">
                    <div class="stall-cell-icon"><?= $icon ?></div>
                    <div class="stall-cell-name"><?= e(mb_substr($stall['stallName'],0,5,'UTF-8')) ?></div>
                    <div class="stall-cell-pos"><?= $zoneKey ?>-<?= $i ?></div>
                  </div>
                <?php else: ?>
                  <div class="stall-cell stall-empty"
                       data-zone="<?= $zoneKey ?>" data-pos="<?= $i ?>">
                    <div class="stall-cell-icon">＋</div>
                    <div class="stall-cell-name">招商中</div>
                    <div class="stall-cell-pos"><?= $zoneKey ?>-<?= $i ?></div>
                  </div>
                <?php endif; ?>
              <?php endfor; ?>
              </div>
              <?php if ($gi < count($topGroups) - 1): ?>
                <div class="alley-gap" data-alley-after="<?= $group[1] ?>"></div>
              <?php endif; ?>
            <?php endforeach; ?>
          </div>

          <div class="zone-aisle">
            <span class="aisle-arrow">→ 主走道 →</span>
          </div>

          <!-- 下排（位置 29~55，分 5 組：6/5/6/5/5）-->
          <div class="zone-row zone-row-bottom">
            <?php
              $botGroups = [[29,34], [35,39], [40,45], [46,50], [51,55]];
              foreach ($botGroups as $gi => $group):
            ?>
              <div class="stall-group">
              <?php for ($i = $group[0]; $i <= $group[1]; $i++): ?>
                <?php
                  $stall = $zones[$zoneKey][$i] ?? null;
                  $icon  = $stall ? ($cat_icons[$stall['category']] ?? '🍴') : '';
                ?>
                <?php if ($stall): ?>
                  <div class="stall-cell stall-active"
                       data-stall-id="<?= (int)$stall['stallId'] ?>"
                       data-zone="<?= $zoneKey ?>"
                       data-pos="<?= $i ?>"
                       data-name="<?= e($stall['stallName']) ?>"
                       data-cat="<?= e($stall['category']) ?>"
                       data-desc="<?= e($stall['description']) ?>"
                       data-time="<?= e($stall['openTime']) ?>"
                       data-rating="<?= e($stall['avg_rating'] ?? '-') ?>"
                       data-comments="<?= (int)$stall['comment_count'] ?>"
                       data-vendor="<?= e($stall['vendorName']) ?>"
                       data-img="<?= e($stall['imageUrl']) ?>">
                    <div class="stall-cell-icon"><?= $icon ?></div>
                    <div class="stall-cell-name"><?= e(mb_substr($stall['stallName'],0,5,'UTF-8')) ?></div>
                    <div class="stall-cell-pos"><?= $zoneKey ?>-<?= $i ?></div>
                  </div>
                <?php else: ?>
                  <div class="stall-cell stall-empty"
                       data-zone="<?= $zoneKey ?>" data-pos="<?= $i ?>">
                    <div class="stall-cell-icon">＋</div>
                    <div class="stall-cell-name">招商中</div>
                    <div class="stall-cell-pos"><?= $zoneKey ?>-<?= $i ?></div>
                  </div>
                <?php endif; ?>
              <?php endfor; ?>
              </div>
              <?php if ($gi < count($botGroups) - 1): ?>
                <div class="alley-gap" data-alley-after="<?= $group[1] ?>"></div>
              <?php endif; ?>
            <?php endforeach; ?>
          </div>
        </div>
      <?php endforeach; ?>

    </div>
  </div>

  <!-- 縮放控制 -->
  <div class="map-controls">
    <button class="zoom-btn" id="zoomReset" title="重設地圖">⌂</button>
    <button class="zoom-btn" id="zoomOut" title="縮小">−</button>
    <button class="zoom-btn" id="zoomIn" title="放大">+</button>
  </div>

  <!-- 導航資訊面板（路徑文字說明） -->
  <div class="nav-info" id="navInfo"></div>

  <!-- 攤位資訊卡 -->
  <div class="stall-popup-overlay" id="popupOverlay"></div>
  <div class="stall-popup" id="stallPopup">
    <button class="popup-close" id="popupClose">×</button>
    <img class="popup-img" id="popupImg" src="" alt="">
    <div class="popup-body">
      <div class="popup-tag" id="popupCat"></div>
      <h2 class="popup-name" id="popupName"></h2>
      <div class="popup-meta">
        <span id="popupVendor"></span>　·　<span id="popupPos"></span>
      </div>
      <div class="popup-meta">
        <span>⭐ <span id="popupRating"></span></span>　·　
        <span>💬 <span id="popupComments"></span> 則評論</span>　·　
        <span>🕐 <span id="popupTime"></span></span>
      </div>
      <p class="popup-desc" id="popupDesc"></p>
      <div class="popup-actions">
        <button class="btn btn-sm popup-nav-from" id="popupSetFrom">📍 從這裡出發</button>
        <button class="btn btn-sm popup-nav-to" id="popupSetTo">🎯 導航到這裡</button>
      </div>
      <a id="popupLink" class="btn">查看完整資訊</a>
    </div>
  </div>
</div>

<script>const BASE_URL = '<?= base_url('') ?>';</script>
<script src="<?= base_url('assets/navigation.js') ?>"></script>
<script src="<?= base_url('assets/map.js') ?>"></script>

<?php include __DIR__ . '/includes/footer.php'; ?>
