<?php
require_once __DIR__ . '/includes/auth.php';
$page_title = '我的排隊';
$user = require_user();

// 處理取消排隊 (POST)
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_check();
    $queueId = (int)($_POST['queueId'] ?? 0);
    if ($queueId > 0) {
        // 只能取消自己的、且還在等待中的號碼牌
        $stmt = db()->prepare("
            UPDATE Queue SET status = 'cancelled'
            WHERE queueId = ? AND userId = ? AND status = 'waiting'
        ");
        $stmt->execute([$queueId, $user['userId']]);
    }
    redirect(base_url('my_queue.php?msg=cancelled'));
}

$msg = $_GET['msg'] ?? '';

include __DIR__ . '/includes/header.php';
?>

<h1 class="page-title">🎫 我的排隊</h1>

<?php if ($msg === 'taken'): ?>
  <div class="alert alert-success">抽號成功！請留意叫號狀態。</div>
<?php elseif ($msg === 'already'): ?>
  <div class="alert alert-info">您已經在這個攤位排隊中囉。</div>
<?php elseif ($msg === 'cancelled'): ?>
  <div class="alert alert-success">已取消排隊。</div>
<?php endif; ?>

<p class="text-muted mb-2">頁面每 6 秒自動更新，不需手動重整。</p>

<!-- 排隊清單會由 JavaScript 動態填入這裡 -->
<div id="queue-container">
  <div class="empty-state">
    <div class="empty-state-icon">⏳</div>
    <p>載入中...</p>
  </div>
</div>

<!-- 取消排隊用的隱藏表單（JS 會動態提交） -->
<form id="cancel-form" method="post" style="display:none;">
  <input type="hidden" name="csrf_token" value="<?= e(csrf_token()) ?>">
  <input type="hidden" name="queueId" id="cancel-queueId" value="">
</form>

<script>
const STATUS_URL = '<?= base_url('queue_status.php') ?>';

// 取消排隊
function cancelQueue(queueId) {
  if (!confirm('確定要取消這個排隊嗎？')) return;
  document.getElementById('cancel-queueId').value = queueId;
  document.getElementById('cancel-form').submit();
}

// 渲染排隊清單
function render(tickets) {
  const container = document.getElementById('queue-container');

  if (!tickets || tickets.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🍜</div>
        <p>你目前沒有正在進行的排隊</p>
        <a href="<?= base_url('stalls.php') ?>" class="btn mt-2">去逛逛攤位 →</a>
      </div>`;
    return;
  }

  let html = '<div class="card-grid" style="grid-template-columns:repeat(auto-fill,minmax(300px,1fr));">';
  tickets.forEach(t => {
    const isCalled = t.status === 'called';
    const cardStyle = isCalled
      ? 'border:2px solid #00b894;background:#eafaf5;'
      : '';
    const statusBadge = isCalled
      ? '<span style="color:#00b894;font-weight:bold;">🔔 輪到你了！請前往取餐</span>'
      : `<span style="color:#636e72;">前面還有 <strong style="color:#d63031;font-size:20px;">${t.ahead}</strong> 組</span>`;

    html += `
      <div class="card" style="padding:20px;${cardStyle}">
        <div class="card-title" style="font-size:20px;">${escapeHtml(t.stallName)}</div>
        <div style="text-align:center;margin:16px 0;">
          <div style="font-size:13px;color:#999;">你的號碼</div>
          <div style="font-size:48px;font-weight:bold;color:#d63031;line-height:1;">${t.myNumber}</div>
        </div>
        <div style="display:flex;justify-content:space-between;padding:12px 0;border-top:1px dashed #ddd;border-bottom:1px dashed #ddd;">
          <div style="text-align:center;flex:1;">
            <div style="font-size:12px;color:#999;">目前叫到</div>
            <div style="font-size:24px;font-weight:bold;">${t.nowCalling}</div>
          </div>
          <div style="text-align:center;flex:1;border-left:1px solid #eee;">
            <div style="font-size:12px;color:#999;">狀態</div>
            <div style="font-size:14px;margin-top:6px;">${statusBadge}</div>
          </div>
        </div>
        <div style="margin-top:14px;text-align:center;">
          ${isCalled
            ? ''
            : `<button onclick="cancelQueue(${t.queueId})" class="btn btn-sm btn-secondary">取消排隊</button>`}
        </div>
      </div>`;
  });
  html += '</div>';
  container.innerHTML = html;
}

// 簡單的 HTML 跳脫（前端防 XSS）
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// 抓取狀態
async function fetchStatus() {
  try {
    const res = await fetch(STATUS_URL);
    const data = await res.json();
    if (data.error === 'not_logged_in') {
      window.location.href = '<?= base_url('login.php') ?>';
      return;
    }
    render(data.tickets);
  } catch (e) {
    console.error('更新失敗', e);
  }
}

// 立即抓一次，之後每 6 秒輪詢
fetchStatus();
setInterval(fetchStatus, 6000);
</script>

<?php include __DIR__ . '/includes/footer.php'; ?>
