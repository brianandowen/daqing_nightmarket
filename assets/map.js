/* ============================================
   大慶夜市地圖 - 互動邏輯（含導航整合）
   ============================================ */

(function() {
  const viewport = document.getElementById('mapViewport');
  const container = document.getElementById('mapContainer');
  const popup = document.getElementById('stallPopup');
  const overlay = document.getElementById('popupOverlay');
  const closeBtn = document.getElementById('popupClose');

  // 縮放狀態（預設放大一點，比之前清楚）
  let scale = 1.0;
  let translateX = 0;
  let translateY = 0;
  const MIN_SCALE = 0.85;
  const MAX_SCALE = 2.5;
  let currentStall = null;  // 當前彈出卡顯示的攤位

  function applyTransform(useTransition = true) {
    container.style.transition = useTransition
      ? 'transform 0.6s cubic-bezier(0.4, 0.0, 0.2, 1)'
      : 'none';
    container.style.transform =
      `translate(calc(-50% + ${translateX}px), calc(-50% + ${translateY}px)) scale(${scale})`;
  }

  // 入場動畫
  function initEntryAnimation() {
    const cells = document.querySelectorAll('.stall-cell');
    cells.forEach((cell, i) => {
      cell.style.animationDelay = (i * 5) + 'ms';
    });
  }

  // 點攤位 → 縮放聚焦 + 彈出卡片
  function focusOnStall(cell) {
    const containerRect = container.getBoundingClientRect();
    const cellRect = cell.getBoundingClientRect();
    const viewportRect = viewport.getBoundingClientRect();

    const cellCenterX = cellRect.left + cellRect.width / 2;
    const cellCenterY = cellRect.top + cellRect.height / 2;
    const viewportCenterX = viewportRect.left + viewportRect.width / 2;
    const viewportCenterY = viewportRect.top + viewportRect.height / 2;

    const targetScale = 1.4;
    const scaleRatio = targetScale / scale;

    translateX = (viewportCenterX - cellCenterX) * scaleRatio + translateX * scaleRatio;
    translateY = (viewportCenterY - cellCenterY) * scaleRatio + translateY * scaleRatio;
    scale = Math.min(MAX_SCALE, targetScale);

    applyTransform(true);

    document.querySelectorAll('.stall-cell.focused').forEach(c => c.classList.remove('focused'));
    cell.classList.add('focused');

    setTimeout(() => showPopup(cell), 500);
  }

  function showPopup(cell) {
    const stallId = cell.dataset.stallId;
    if (!stallId) return;

    currentStall = {
      zone: cell.dataset.zone,
      pos: parseInt(cell.dataset.pos, 10),
    };

    document.getElementById('popupName').textContent = cell.dataset.name;
    document.getElementById('popupCat').textContent = cell.dataset.cat;
    document.getElementById('popupDesc').textContent = cell.dataset.desc;
    document.getElementById('popupTime').textContent = cell.dataset.time;
    document.getElementById('popupRating').textContent = cell.dataset.rating;
    document.getElementById('popupComments').textContent = cell.dataset.comments;
    document.getElementById('popupVendor').textContent = cell.dataset.vendor;
    document.getElementById('popupPos').textContent =
      `${cell.dataset.zone} 區 第 ${cell.dataset.pos} 號`;
    document.getElementById('popupImg').src = cell.dataset.img;
    document.getElementById('popupLink').href = BASE_URL + 'stall.php?id=' + stallId;

    popup.classList.add('active');
    overlay.classList.add('active');
  }

  function hidePopup() {
    popup.classList.remove('active');
    overlay.classList.remove('active');
    document.querySelectorAll('.stall-cell.focused').forEach(c => c.classList.remove('focused'));
    currentStall = null;
  }

  // 縮放（按鈕縮放時順便歸位，避免地圖跑到邊角）
  function zoomIn() {
    scale = Math.min(MAX_SCALE, scale * 1.3);
    translateX = 0;
    translateY = 0;
    applyTransform(true);
  }
  function zoomOut() {
    scale = Math.max(MIN_SCALE, scale / 1.3);
    translateX = 0;
    translateY = 0;
    applyTransform(true);
  }
  function zoomReset() {
    scale = 1.0;
    translateX = 0;
    translateY = 0;
    applyTransform(true);
    hidePopup();
  }

  // 拖拉
  let isDragging = false;
  let dragStartX = 0, dragStartY = 0;
  let dragOriginX = 0, dragOriginY = 0;

  viewport.addEventListener('mousedown', (e) => {
    if (e.target.closest('.stall-cell')) return;
    isDragging = true;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragOriginX = translateX;
    dragOriginY = translateY;
    viewport.style.cursor = 'grabbing';
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    translateX = dragOriginX + (e.clientX - dragStartX);
    translateY = dragOriginY + (e.clientY - dragStartY);
    applyTransform(false);
  });

  window.addEventListener('mouseup', () => {
    if (isDragging) {
      isDragging = false;
      viewport.style.cursor = 'default';
    }
  });

  // 滾輪縮放
  viewport.addEventListener('wheel', (e) => {
    e.preventDefault();
    if (e.deltaY < 0) zoomIn();
    else zoomOut();
  }, { passive: false });

  // 攤位點擊
  document.querySelectorAll('.stall-cell.stall-active').forEach(cell => {
    cell.addEventListener('click', (e) => {
      e.stopPropagation();
      focusOnStall(cell);
    });
  });

  document.querySelectorAll('.stall-cell.stall-empty').forEach(cell => {
    cell.addEventListener('click', () => {
      alert(`此位置（${cell.dataset.zone} 區 第 ${cell.dataset.pos} 號）為招商中空位`);
    });
  });

  // 按鈕綁定
  document.getElementById('zoomIn').addEventListener('click', zoomIn);
  document.getElementById('zoomOut').addEventListener('click', zoomOut);
  document.getElementById('zoomReset').addEventListener('click', zoomReset);
  closeBtn.addEventListener('click', hidePopup);
  overlay.addEventListener('click', hidePopup);

  // ESC 關閉彈窗
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hidePopup();
  });

  // ════════════════════════════════════════
  // 導航整合：從卡片設定起點 / 終點
  // ════════════════════════════════════════
  document.getElementById('popupSetFrom').addEventListener('click', () => {
    if (!currentStall || !window.NavSystem) return;
    window.NavSystem.setNavPoint(currentStall.zone, currentStall.pos, true);
    hidePopup();
    // 縮放回去看全圖
    setTimeout(() => {
      scale = 1.0;
      translateX = 0;
      translateY = 0;
      applyTransform(true);
    }, 100);
  });

  document.getElementById('popupSetTo').addEventListener('click', () => {
    if (!currentStall || !window.NavSystem) return;
    window.NavSystem.setNavPoint(currentStall.zone, currentStall.pos, false);
    hidePopup();
    setTimeout(() => {
      scale = 1.0;
      translateX = 0;
      translateY = 0;
      applyTransform(true);
    }, 100);
  });

  // ════════════════════════════════════════
  // 處理從 stall.php 跳轉過來的 ?focus 參數
  // ════════════════════════════════════════
  const urlParams = new URLSearchParams(window.location.search);
  const focusStallId = urlParams.get('focus');
  if (focusStallId) {
    setTimeout(() => {
      const target = document.querySelector(`.stall-cell[data-stall-id="${focusStallId}"]`);
      if (target) focusOnStall(target);
    }, 400);
  }

  // 初始化
  initEntryAnimation();
  applyTransform(false);  // 套用初始縮放（無動畫）
})();