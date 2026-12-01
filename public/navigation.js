/* ============================================
   大慶夜市地圖 - 導航系統
   功能：座標換算、路徑演算法、SVG 動畫
   ============================================ */

(function() {
  // ════════════════════════════════════════
  // 橫向小巷的 pos 位置（穿過上下排之間，可以抄近路）
  // ════════════════════════════════════════
  const SMALL_ALLEYS = [7, 14, 21];

  // ════════════════════════════════════════
  // 座標換算（使用螢幕座標，自動含 scale）
  // SVG 在 viewport 內，不在 container 內，所以不會被 scale 影響
  // ════════════════════════════════════════
  // 座標換算（SVG 與 container 同層，跟著一起 scale）
  // 全部用未縮放的「相對 container」座標
  // ════════════════════════════════════════
  function getContainerEl() {
    return document.getElementById('mapContainer');
  }

  // 計算元素「相對 container 左上角」的未縮放座標
  function elementCenterInContainer(el) {
    if (!el) {
      console.warn('[Nav] element not found');
      return null;
    }
    const container = getContainerEl();
    if (!container) return null;
    // 由於 container 有 scale + translate(-50%, -50%)，不能直接用 getBoundingClientRect 減 container 的位置（會被 scale 影響）
    // 用 offsetParent 鏈一路加總，得到「相對 container 內部」的位置
    let x = 0, y = 0;
    let node = el;
    while (node && node !== container) {
      x += node.offsetLeft;
      y += node.offsetTop;
      node = node.offsetParent;
    }
    return {
      x: x + el.offsetWidth / 2,
      y: y + el.offsetHeight / 2,
      w: el.offsetWidth,
      h: el.offsetHeight,
    };
  }

  function stallToXY(zone, pos) {
    const cell = document.querySelector(
      `.stall-cell[data-zone="${zone}"][data-pos="${pos}"]`
    );
    const result = elementCenterInContainer(cell);
    if (!result) {
      console.error(`[Nav] 找不到攤位 ${zone}-${pos}`);
      return { x: 0, y: 0 };
    }
    return { x: result.x, y: result.y };
  }

  function stallToAisle(zone, pos) {
    const stall = stallToXY(zone, pos);
    const cell = document.querySelector(
      `.stall-cell[data-zone="${zone}"][data-pos="${pos}"]`
    );
    if (!cell) return stall;
    const offset = cell.offsetHeight / 2 + 15;
    if (pos <= 28) {
      return { x: stall.x, y: stall.y + offset };
    } else {
      return { x: stall.x, y: stall.y - offset };
    }
  }

  function getZoneRect(zone) {
    const zoneEl = document.querySelector(`.map-zone[data-zone="${zone}"]`);
    if (!zoneEl) return null;
    const p = elementCenterInContainer(zoneEl);
    if (!p) return null;
    return {
      top: p.y - p.h / 2,
      bottom: p.y + p.h / 2,
      left: p.x - p.w / 2,
      right: p.x + p.w / 2,
      midX: p.x,
      midY: p.y,
    };
  }

  function zoneExitXY(zone) {
    const r = getZoneRect(zone);
    return r ? { x: r.midX, y: r.bottom } : { x: 0, y: 0 };
  }
  function zoneEntryXY(zone) {
    const r = getZoneRect(zone);
    return r ? { x: r.midX, y: r.top } : { x: 0, y: 0 };
  }

  function aisleY(zone, isTop) {
    const sample = document.querySelector(
      `.stall-cell[data-zone="${zone}"][data-pos="${isTop ? 1 : 29}"]`
    );
    if (!sample) return 0;
    const p = elementCenterInContainer(sample);
    if (!p) return 0;
    const halfH = p.h / 2;
    return isTop ? (p.y + halfH + 25) : (p.y - halfH - 25);
  }

  function nearestAlleyX(zone, targetX) {
    const gaps = document.querySelectorAll(
      `.map-zone[data-zone="${zone}"] .alley-gap`
    );
    if (!gaps.length) return targetX;
    let best = null;
    let bestDist = Infinity;
    gaps.forEach(g => {
      const c = elementCenterInContainer(g);
      if (!c) return;
      const d = Math.abs(c.x - targetX);
      if (d < bestDist) { bestDist = d; best = c.x; }
    });
    return best != null ? best : targetX;
  }

  // ════════════════════════════════════════
  // 路徑演算法（簡化規則式）
  // ════════════════════════════════════════

  /**
   * 計算從 (fromZone, fromPos) 到 (toZone, toPos) 的路徑點
   * 嚴格規則：路徑只走「走道」與「巷弄縫隙」，絕不穿過攤位
   *
   * 進出攤位：垂直線（攤位中心 → 上方/下方走道）
   * 走道移動：水平線（沿 aisleY）
   * 換排/跨區：垂直線（沿巷弄縫隙 X 或跨區口 X）
   */
  function calcPath(fromZone, fromPos, toZone, toPos) {
    const path = [];
    const startStall = stallToXY(fromZone, fromPos);
    const endStall = stallToXY(toZone, toPos);
    const fromTopRow = fromPos <= 28;
    const toTopRow = toPos <= 28;

    const startAisleY = aisleY(fromZone, fromTopRow);
    const endAisleY = aisleY(toZone, toTopRow);

    // 起點：從攤位中心垂直到本攤所在排的走道
    path.push(startStall);
    path.push({ x: startStall.x, y: startAisleY });

    if (fromZone === toZone) {
      // 同區
      if (fromTopRow === toTopRow) {
        // 同排：沿同一條走道直走到終點上方
        path.push({ x: endStall.x, y: endAisleY });
      } else {
        // 跨排：起點走道 → 巷弄縫隙 → 對排走道 → 終點上方
        const midX = (startStall.x + endStall.x) / 2;
        const crossAlleyX = nearestAlleyX(fromZone, midX);
        path.push({ x: crossAlleyX, y: startAisleY });
        path.push({ x: crossAlleyX, y: endAisleY });
        path.push({ x: endStall.x, y: endAisleY });
      }
    } else {
      // 跨區
      const zones = ['A', 'B', 'C'];
      const fromIdx = zones.indexOf(fromZone);
      const toIdx = zones.indexOf(toZone);
      const goingUp = toIdx < fromIdx;  // 往上跨區（B->A、C->B、C->A）

      const fromZoneRect = getZoneRect(fromZone);
      const toZoneRect = getZoneRect(toZone);
      const bridgeX = fromZoneRect.midX;

      // 出口排：往上跨用上排走道、往下跨用下排走道
      const exitRowIsTop = goingUp;
      const exitRowAisleY = aisleY(fromZone, exitRowIsTop);

      // 若起點不在出口排，先穿巷弄到出口排
      if (fromTopRow !== exitRowIsTop) {
        const startCrossAlleyX = nearestAlleyX(fromZone, startStall.x);
        path.push({ x: startCrossAlleyX, y: startAisleY });
        path.push({ x: startCrossAlleyX, y: exitRowAisleY });
      }

      // 沿出口排走道走到跨區口
      path.push({ x: bridgeX, y: exitRowAisleY });

      // 穿過跨區口
      const fromEdgeY = goingUp ? fromZoneRect.top : fromZoneRect.bottom;
      path.push({ x: bridgeX, y: fromEdgeY });

      // 若跨兩區（A↔C），穿過 B 區
      if (Math.abs(toIdx - fromIdx) === 2) {
        const bRect = getZoneRect('B');
        const bEnterY = goingUp ? bRect.bottom : bRect.top;
        const bExitY = goingUp ? bRect.top : bRect.bottom;
        path.push({ x: bridgeX, y: bEnterY });
        path.push({ x: bridgeX, y: bExitY });
      }

      // 進入目標區
      const toEdgeY = goingUp ? toZoneRect.bottom : toZoneRect.top;
      path.push({ x: bridgeX, y: toEdgeY });

      // 進入目標區後到「入口排」走道（與出口排相反）
      const entryRowIsTop = !goingUp;
      const entryRowAisleY = aisleY(toZone, entryRowIsTop);
      path.push({ x: bridgeX, y: entryRowAisleY });

      // 若終點不在入口排，穿巷弄到對排
      if (entryRowIsTop !== toTopRow) {
        const endCrossAlleyX = nearestAlleyX(toZone, endStall.x);
        path.push({ x: endCrossAlleyX, y: entryRowAisleY });
        path.push({ x: endCrossAlleyX, y: endAisleY });
        path.push({ x: endStall.x, y: endAisleY });
      } else {
        // 同排，沿走道走到終點上方
        path.push({ x: endStall.x, y: entryRowAisleY });
      }
    }

    // 終點：從走道垂直進入攤位中心
    path.push(endStall);
    return path;
  }

  // ════════════════════════════════════════
  // 路徑文字說明
  // ════════════════════════════════════════
  function pathToDirections(fromZone, fromPos, toZone, toPos, pathLen) {
    const lines = [];
    lines.push(`起點：${fromZone} 區 第 ${fromPos} 號`);
    if (fromZone === toZone) {
      const fromTopRow = fromPos <= 28;
      const toTopRow = toPos <= 28;
      if (fromTopRow !== toTopRow) {
        lines.push('穿過橫向小巷到對排');
      }
      const direction = toPos > fromPos ? '往右' : '往左';
      lines.push(`沿 ${fromZone} 區走道${direction}走`);
    } else {
      lines.push(`先走到 ${fromZone} 區的跨區通道`);
      const zones = ['A', 'B', 'C'];
      const fromIdx = zones.indexOf(fromZone);
      const toIdx = zones.indexOf(toZone);
      if (Math.abs(toIdx - fromIdx) === 2) {
        lines.push(`穿越 B 區，繼續往 ${toZone} 區方向走`);
      } else {
        lines.push(`進入 ${toZone} 區`);
      }
      const toTopRow = toPos <= 28;
      lines.push(`走到 ${toZone} 區${toTopRow ? '上' : '下'}排第 ${toPos > 28 ? toPos - 28 : toPos} 個位置`);
    }
    lines.push(`抵達：${toZone} 區 第 ${toPos} 號`);

    // 估距（每像素約 0.05 公尺，瞎掰用）
    const distMeters = Math.round(pathLen * 0.05);
    const timeSeconds = Math.round(distMeters / 1.2);  // 1.2 m/s 步速

    return {
      lines: lines,
      distance: distMeters,
      time: timeSeconds,
    };
  }

  // 計算路徑總長度（像素）
  function pathLength(points) {
    let len = 0;
    for (let i = 1; i < points.length; i++) {
      const dx = points[i].x - points[i-1].x;
      const dy = points[i].y - points[i-1].y;
      len += Math.sqrt(dx*dx + dy*dy);
    }
    return len;
  }

  // ════════════════════════════════════════
  // SVG 路徑繪製與動畫
  // ════════════════════════════════════════
  function pointsToPathD(points) {
    if (!points.length) return '';
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      d += ` L ${points[i].x} ${points[i].y}`;
    }
    return d;
  }

  function clearOverlay() {
    const overlay = document.getElementById('navOverlay');
    if (overlay) overlay.innerHTML = '';
  }

  function drawNavigation(fromZone, fromPos, toZone, toPos) {
    const overlay = document.getElementById('navOverlay');
    if (!overlay) return;

    overlay.innerHTML = '';

    // SVG 跟 container 同尺寸（與攤位同層、座標系統一致）
    const container = document.getElementById('mapContainer');
    const W = container.offsetWidth;
    const H = container.offsetHeight;
    overlay.setAttribute('viewBox', `0 0 ${W} ${H}`);
    overlay.setAttribute('width', W);
    overlay.setAttribute('height', H);

    const points = calcPath(fromZone, fromPos, toZone, toPos);
    const pathD = pointsToPathD(points);
    const len = pathLength(points);

    // SVG 命名空間
    const SVG_NS = 'http://www.w3.org/2000/svg';

    // 路徑（背景描邊）
    const bgPath = document.createElementNS(SVG_NS, 'path');
    bgPath.setAttribute('d', pathD);
    bgPath.setAttribute('class', 'nav-path-bg');
    overlay.appendChild(bgPath);

    // 動畫路徑（前景，會跑動畫）
    const animPath = document.createElementNS(SVG_NS, 'path');
    animPath.setAttribute('d', pathD);
    animPath.setAttribute('class', 'nav-path-anim');
    animPath.setAttribute('id', 'navPathAnim');
    // 動畫起始：先把整條線藏起來，再從頭一段一段顯示
    animPath.style.strokeDasharray = len;
    animPath.style.strokeDashoffset = len;
    overlay.appendChild(animPath);

    // 起點標記（綠色 + 文字）
    const startMark = document.createElementNS(SVG_NS, 'circle');
    startMark.setAttribute('cx', points[0].x);
    startMark.setAttribute('cy', points[0].y);
    startMark.setAttribute('r', 22);
    startMark.setAttribute('class', 'nav-marker-start');
    overlay.appendChild(startMark);

    const startLabel = document.createElementNS(SVG_NS, 'text');
    startLabel.setAttribute('x', points[0].x);
    startLabel.setAttribute('y', points[0].y + 4);
    startLabel.setAttribute('class', 'nav-marker-text');
    startLabel.textContent = '起';
    overlay.appendChild(startLabel);

    // 終點標記（紅色 + 文字）
    const endPoint = points[points.length - 1];
    const endMark = document.createElementNS(SVG_NS, 'circle');
    endMark.setAttribute('cx', endPoint.x);
    endMark.setAttribute('cy', endPoint.y);
    endMark.setAttribute('r', 22);
    endMark.setAttribute('class', 'nav-marker-end');
    overlay.appendChild(endMark);

    const endLabel = document.createElementNS(SVG_NS, 'text');
    endLabel.setAttribute('x', endPoint.x);
    endLabel.setAttribute('y', endPoint.y + 4);
    endLabel.setAttribute('class', 'nav-marker-text');
    endLabel.textContent = '終';
    overlay.appendChild(endLabel);

    // 移動的紅點（沿路徑動）
    const dot = document.createElementNS(SVG_NS, 'circle');
    dot.setAttribute('r', 8);
    dot.setAttribute('class', 'nav-moving-dot');
    overlay.appendChild(dot);

    // 用 animateMotion 讓紅點沿路徑跑（無限循環）
    const motion = document.createElementNS(SVG_NS, 'animateMotion');
    motion.setAttribute('dur', '4s');
    motion.setAttribute('repeatCount', 'indefinite');
    motion.setAttribute('rotate', 'auto');
    const motionPath = document.createElementNS(SVG_NS, 'mpath');
    motionPath.setAttributeNS('http://www.w3.org/1999/xlink', 'href', '#navPathAnim');
    motion.appendChild(motionPath);
    dot.appendChild(motion);

    // 觸發路徑描繪動畫（CSS animation）
    // 先 reflow 一下確保樣式套用
    void animPath.getBoundingClientRect();
    animPath.classList.add('animating');

    // 顯示文字導航
    const info = pathToDirections(fromZone, fromPos, toZone, toPos, len);
    const infoBox = document.getElementById('navInfo');
    if (infoBox) {
      infoBox.innerHTML = `
        <div class="nav-info-row">
          <span class="nav-info-icon">📏</span>
          <span>約 ${info.distance} 公尺，步行 ${info.time} 秒</span>
        </div>
        <div class="nav-info-steps">
          ${info.lines.map((line, i) => `
            <div class="nav-step">
              <span class="nav-step-num">${i+1}</span>
              <span>${line}</span>
            </div>
          `).join('')}
        </div>
        <button class="btn btn-sm btn-secondary" onclick="window.clearNav()">清除路徑</button>
      `;
      infoBox.classList.add('active');
    }

    return { points, length: len, info };
  }

  // 清除導航
  function clearNav() {
    clearOverlay();
    const infoBox = document.getElementById('navInfo');
    if (infoBox) {
      infoBox.classList.remove('active');
      infoBox.innerHTML = '';
    }
    window.navState = { from: null, to: null };
  }
  window.clearNav = clearNav;

  // ════════════════════════════════════════
  // 起終點選擇邏輯
  // ════════════════════════════════════════
  window.navState = { from: null, to: null };

  function setNavPoint(zone, pos, asStart) {
    if (asStart) {
      window.navState.from = { zone, pos };
    } else {
      window.navState.to = { zone, pos };
    }
    // 更新搜尋條顯示
    if (window.navState.from) {
      document.getElementById('navFromInput').value = `${window.navState.from.zone}-${window.navState.from.pos}`;
    }
    if (window.navState.to) {
      document.getElementById('navToInput').value = `${window.navState.to.zone}-${window.navState.to.pos}`;
    }
    // 兩個都有 → 自動觸發導航
    if (window.navState.from && window.navState.to) {
      drawNavigation(
        window.navState.from.zone, window.navState.from.pos,
        window.navState.to.zone, window.navState.to.pos
      );
    }
  }
  window.setNavPoint = setNavPoint;

  // 手動輸入解析（A-32 → {zone:'A', pos:32}）
  function parseInput(str) {
    const m = (str || '').toUpperCase().match(/^([ABC])-?(\d+)$/);
    if (!m) return null;
    const zone = m[1];
    const pos = parseInt(m[2], 10);
    if (pos < 1 || pos > 55) return null;
    return { zone, pos };
  }

  // 處理表單送出
  function handleNavForm() {
    const fromStr = document.getElementById('navFromInput').value;
    const toStr = document.getElementById('navToInput').value;
    const from = parseInput(fromStr);
    const to = parseInput(toStr);
    if (!from || !to) {
      alert('請輸入正確格式（例如 A-32、B-25）');
      return;
    }
    window.navState.from = from;
    window.navState.to = to;
    drawNavigation(from.zone, from.pos, to.zone, to.pos);
  }
  window.handleNavForm = handleNavForm;

  // 暴露給 map.js 用
  window.NavSystem = {
    setNavPoint: setNavPoint,
    drawNavigation: drawNavigation,
    clearNav: clearNav,
  };
})();
