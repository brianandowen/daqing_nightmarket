import { Fragment } from "react";
import Script from "next/script";
import { db } from "@/lib/db";
import { CATEGORY_ICONS } from "@/lib/constants";
import { NavGoButton, NavClearButton } from "./NavControls";

type MapStall = {
  stallId: number;
  stallName: string;
  category: string;
  description: string | null;
  openTime: string | null;
  imageUrl: string | null;
  vendorName: string;
  commentCount: number;
  avgRating: number | null;
};

const ZONES = ["A", "B", "C"] as const;
const TOP_GROUPS: [number, number][] = [
  [1, 6],
  [7, 12],
  [13, 17],
  [18, 23],
  [24, 28],
];
const BOTTOM_GROUPS: [number, number][] = [
  [29, 34],
  [35, 39],
  [40, 45],
  [46, 50],
  [51, 55],
];
const ZONE_TITLES: Record<string, string> = {
  A: "A 區　入口附近",
  B: "B 區　主要逛街區",
  C: "C 區　深處美食區",
};

function range(from: number, to: number): number[] {
  return Array.from({ length: to - from + 1 }, (_, i) => from + i);
}

function StallCell({ zoneKey, pos, stall }: { zoneKey: string; pos: number; stall?: MapStall }) {
  if (!stall) {
    return (
      <div className="stall-cell stall-empty" data-zone={zoneKey} data-pos={pos}>
        <div className="stall-cell-icon">＋</div>
        <div className="stall-cell-name">招商中</div>
        <div className="stall-cell-pos">
          {zoneKey}-{pos}
        </div>
      </div>
    );
  }
  const icon = CATEGORY_ICONS[stall.category] ?? "🍴";
  const shortName = Array.from(stall.stallName).slice(0, 5).join("");
  return (
    <div
      className="stall-cell stall-active"
      data-stall-id={stall.stallId}
      data-zone={zoneKey}
      data-pos={pos}
      data-name={stall.stallName}
      data-cat={stall.category}
      data-desc={stall.description ?? ""}
      data-time={stall.openTime ?? ""}
      data-rating={stall.avgRating ?? "-"}
      data-comments={stall.commentCount}
      data-vendor={stall.vendorName}
      data-img={stall.imageUrl ?? ""}
    >
      <div className="stall-cell-icon">{icon}</div>
      <div className="stall-cell-name">{shortName}</div>
      <div className="stall-cell-pos">
        {zoneKey}-{pos}
      </div>
    </div>
  );
}

function ZoneRow({
  zoneKey,
  groups,
  positions,
}: {
  zoneKey: string;
  groups: [number, number][];
  positions: Record<number, MapStall>;
}) {
  return (
    <>
      {groups.map((group, gi) => (
        <Fragment key={gi}>
          <div className="stall-group">
            {range(group[0], group[1]).map((pos) => (
              <StallCell zoneKey={zoneKey} pos={pos} stall={positions[pos]} key={pos} />
            ))}
          </div>
          {gi < groups.length - 1 && <div className="alley-gap" data-alley-after={group[1]} />}
        </Fragment>
      ))}
    </>
  );
}

export default async function MapPage() {
  const stalls = await db.stall.findMany({
    where: { status: "active", mapZone: { not: null }, mapPosition: { not: null } },
    include: { vendor: { select: { vendorName: true } }, comments: { select: { rating: true } } },
    orderBy: [{ mapZone: "asc" }, { mapPosition: "asc" }],
  });

  const zones: Record<string, Record<number, MapStall>> = { A: {}, B: {}, C: {} };
  for (const s of stalls) {
    const commentCount = s.comments.length;
    const avgRating = commentCount
      ? Math.round((s.comments.reduce((sum, c) => sum + c.rating, 0) / commentCount) * 10) / 10
      : null;
    zones[s.mapZone!][s.mapPosition!] = {
      stallId: s.stallId,
      stallName: s.stallName,
      category: s.category,
      description: s.description,
      openTime: s.openTime,
      imageUrl: s.imageUrl,
      vendorName: s.vendor.vendorName,
      commentCount,
      avgRating,
    };
  }

  return (
    <>
      <div className="map-page">
        <div className="map-header">
          <h1 className="map-title">🏮 大慶夜市平面圖</h1>
          <p className="map-subtitle">點擊任一攤位查看詳情，或使用下方導航功能規劃路線</p>
        </div>

        <div className="nav-bar">
          <div className="nav-form">
            <div className="nav-field">
              <label>📍 我在</label>
              <input type="text" id="navFromInput" placeholder="例：A-32" maxLength={5} />
            </div>
            <div className="nav-arrow">→</div>
            <div className="nav-field">
              <label>🎯 想去</label>
              <input type="text" id="navToInput" placeholder="例：B-25" maxLength={5} />
            </div>
            <NavGoButton />
            <NavClearButton />
          </div>
          <p className="nav-hint">💡 小提示：也可以直接點地圖上的攤位，從彈出卡片設為起點或終點</p>
        </div>

        <div className="map-legend">
          <span className="legend-item">
            <span className="legend-dot" style={{ background: "#C0392B" }} />A 區
          </span>
          <span className="legend-item">
            <span className="legend-dot" style={{ background: "#C28800" }} />B 區
          </span>
          <span className="legend-item">
            <span className="legend-dot" style={{ background: "#1C7293" }} />C 區
          </span>
          <span className="legend-item">
            <span className="legend-dot" style={{ background: "#00b894" }} />起點
          </span>
          <span className="legend-item">
            <span className="legend-dot" style={{ background: "#e84393" }} />終點
          </span>
          <span className="legend-item legend-empty">
            <span className="legend-dot legend-dot-empty" />招商中
          </span>
        </div>

        <div className="map-viewport" id="mapViewport">
          <div className="map-container" id="mapContainer">
            <svg id="navOverlay" className="nav-overlay" xmlns="http://www.w3.org/2000/svg" />

            {ZONES.map((zoneKey) => (
              <div className={`map-zone zone-${zoneKey.toLowerCase()}`} data-zone={zoneKey} key={zoneKey}>
                <div className="zone-label">{ZONE_TITLES[zoneKey]}</div>

                <div className="zone-row zone-row-top">
                  <ZoneRow zoneKey={zoneKey} groups={TOP_GROUPS} positions={zones[zoneKey]} />
                </div>

                <div className="zone-aisle">
                  <span className="aisle-arrow">→ 主走道 →</span>
                </div>

                <div className="zone-row zone-row-bottom">
                  <ZoneRow zoneKey={zoneKey} groups={BOTTOM_GROUPS} positions={zones[zoneKey]} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="map-controls">
          <button className="zoom-btn" id="zoomReset" title="重設地圖">
            ⌂
          </button>
          <button className="zoom-btn" id="zoomOut" title="縮小">
            −
          </button>
          <button className="zoom-btn" id="zoomIn" title="放大">
            +
          </button>
        </div>

        <div className="nav-info" id="navInfo" />

        <div className="stall-popup-overlay" id="popupOverlay" />
        <div className="stall-popup" id="stallPopup">
          <button className="popup-close" id="popupClose">
            ×
          </button>
          {/* No src: map.js sets it on click. Omitted (not "") so React/the
              browser don't treat an empty src as a request to reload the page. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="popup-img" id="popupImg" alt="" />
          <div className="popup-body">
            <div className="popup-tag" id="popupCat" />
            <h2 className="popup-name" id="popupName" />
            <div className="popup-meta">
              <span id="popupVendor" />
              　·
              <span id="popupPos" />
            </div>
            <div className="popup-meta">
              <span>
                ⭐ <span id="popupRating" />
              </span>
              　·
              <span>
                💬 <span id="popupComments" /> 則評論
              </span>
              　·
              <span>
                🕐 <span id="popupTime" />
              </span>
            </div>
            <p className="popup-desc" id="popupDesc" />
            <div className="popup-actions">
              <button className="btn btn-sm popup-nav-from" id="popupSetFrom">
                📍 從這裡出發
              </button>
              <button className="btn btn-sm popup-nav-to" id="popupSetTo">
                🎯 導航到這裡
              </button>
            </div>
            <a id="popupLink" className="btn">
              查看完整資訊
            </a>
          </div>
        </div>
      </div>

      <Script src="/navigation.js" strategy="afterInteractive" />
      <Script src="/map.js" strategy="afterInteractive" />
    </>
  );
}
