import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { toggleFavoriteAction, submitCommentAction } from "@/lib/actions/stall";
import { drawQueueAction } from "@/lib/actions/queue";

function locationHint(zone: string, pos: number) {
  let hint =
    zone === "A"
      ? "從夜市入口進入後，攤位就在 A 區"
      : zone === "B"
        ? "從入口進入，沿主走道走到中段就會看到 B 區"
        : "從入口進入，穿過 A 區、B 區後即可抵達 C 區";
  hint += pos <= 28 ? `上排第 ${pos} 個位置` : `下排第 ${pos - 28} 個位置`;
  return hint;
}

export default async function StallDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ err?: string }>;
}) {
  const { id } = await params;
  const { err } = await searchParams;
  const stallId = Number(id);
  if (!Number.isInteger(stallId) || stallId <= 0) notFound();

  const stall = await db.stall.findUnique({
    where: { stallId },
    include: { vendor: { select: { vendorName: true } }, comments: { select: { rating: true } } },
  });
  if (!stall) notFound();

  const commentCount = stall.comments.length;
  const avgRating = commentCount
    ? Math.round((stall.comments.reduce((sum, c) => sum + c.rating, 0) / commentCount) * 10) / 10
    : null;

  const [products, comments, user] = await Promise.all([
    db.product.findMany({ where: { stallId }, orderBy: { productId: "asc" } }),
    db.comment.findMany({
      where: { stallId },
      include: { user: { select: { userName: true } } },
      orderBy: { commentDate: "desc" },
    }),
    getCurrentUser(),
  ]);

  const isFav = user
    ? Boolean(
        await db.favorite.findUnique({
          where: { userId_stallId: { userId: user.userId, stallId } },
        })
      )
    : false;

  return (
    <>
      <Link href="/stalls" className="btn btn-sm btn-secondary mb-2">
        ← 返回列表
      </Link>

      {err === "queue" && <div className="alert alert-error">抽號失敗，請稍後再試一次。</div>}

      <div className="stall-hero">
        {stall.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="stall-hero-img" src={stall.imageUrl} alt={stall.stallName} />
        ) : (
          <div className="stall-hero-img-placeholder">🍜</div>
        )}
        <div className="stall-hero-body">
          <h1 className="stall-hero-title">{stall.stallName}</h1>
          <div className="stall-hero-meta">
            <span className="badge">{stall.category}</span>
            <span style={{ marginLeft: 12 }}>🕒 {stall.openTime ?? "—"}</span>
            <span style={{ marginLeft: 12 }}>👤 {stall.vendor.vendorName}</span>
            {avgRating && (
              <span style={{ marginLeft: 12 }}>
                ⭐ {avgRating} / 5（{commentCount} 則評論）
              </span>
            )}
          </div>
          <p style={{ margin: "12px 0", color: "#444", lineHeight: 1.7 }}>
            {stall.description || "此攤位尚未提供描述"}
          </p>

          {user ? (
            <>
              <form action={toggleFavoriteAction} style={{ display: "inline" }}>
                <input type="hidden" name="stallId" value={stallId} />
                <button type="submit" className={`btn ${isFav ? "btn-secondary" : ""}`}>
                  {isFav ? "💔 取消收藏" : "❤️ 加入收藏"}
                </button>
              </form>{" "}
              <form action={drawQueueAction} style={{ display: "inline" }}>
                <input type="hidden" name="stallId" value={stallId} />
                <button type="submit" className="btn btn-success">
                  🎫 線上抽號排隊
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className="btn btn-secondary">
                登入後可收藏
              </Link>{" "}
              <Link href="/login" className="btn btn-secondary">
                登入後可線上排隊
              </Link>
            </>
          )}
        </div>
      </div>

      {stall.mapZone && stall.mapPosition != null && (
        <div className="stall-location-card">
          <div className="loc-header">
            <span className="loc-icon">📍</span>
            <div>
              <h3 className="loc-title">攤位位置</h3>
              <p className="loc-subtitle">
                {stall.mapZone} 區　第 {stall.mapPosition} 號
              </p>
            </div>
          </div>
          <div className="loc-body">
            <div className="mini-map">
              {(() => {
                const zone = stall.mapZone!;
                const pos = stall.mapPosition!;
                const row = pos <= 28 ? "top" : "bottom";
                const col = pos <= 28 ? pos : pos - 28;
                return (
                  <>
                    <div className={`mini-zone-label mini-zone-${zone.toLowerCase()}`}>{zone} 區</div>
                    <div className={`mini-row mini-row-top ${row === "top" ? "active-row" : ""}`}>
                      {Array.from({ length: 28 }, (_, i) => i + 1).map((c) => (
                        <span
                          key={c}
                          className={`mini-cell ${row === "top" && c === col ? "mini-cell-target" : ""}`}
                        />
                      ))}
                    </div>
                    <div className="mini-aisle">→ 走道 →</div>
                    <div className={`mini-row mini-row-bottom ${row === "bottom" ? "active-row" : ""}`}>
                      {Array.from({ length: 27 }, (_, i) => i + 1).map((c) => (
                        <span
                          key={c}
                          className={`mini-cell ${row === "bottom" && c === col ? "mini-cell-target" : ""}`}
                        />
                      ))}
                    </div>
                  </>
                );
              })()}
            </div>
            <div className="loc-instructions">
              <h4>🚶 怎麼走</h4>
              <p>{locationHint(stall.mapZone, stall.mapPosition)}</p>
              {/* Plain <a>: the map page's scripts bind DOM listeners once on load. */}
              <a href={`/map?focus=${stallId}`} className="btn btn-sm">
                在地圖上查看 →
              </a>
            </div>
          </div>
        </div>
      )}

      <h2 className="section-title">🍱 招牌商品</h2>
      {products.length === 0 ? (
        <p className="text-muted">尚未上架商品</p>
      ) : (
        <div className="card-grid">
          {products.map((p) => (
            <div className="card" key={p.productId}>
              {p.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="card-img" src={p.imageUrl} alt={p.productName} />
              ) : (
                <div className="card-img-placeholder" style={{ height: 140, fontSize: 42 }}>
                  🍴
                </div>
              )}
              <div className="card-body">
                <div className="card-title">{p.productName}</div>
                <p className="card-desc">{p.productDesc ?? ""}</p>
                <p style={{ marginTop: 10, fontSize: 20, color: "var(--primary)", fontWeight: "bold" }}>
                  NT$ {p.price.toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      <h2 className="section-title" id="comments">
        💬 評論區（{comments.length} 則）
      </h2>

      {user ? (
        <form
          action={submitCommentAction}
          className="form-card"
          style={{ maxWidth: "none", margin: "0 0 20px 0" }}
        >
          <input type="hidden" name="stallId" value={stallId} />
          <div className="form-group">
            <label className="form-label">星等評分</label>
            <select name="rating" className="form-control" required defaultValue="5">
              <option value="5">⭐⭐⭐⭐⭐ 非常滿意</option>
              <option value="4">⭐⭐⭐⭐ 還不錯</option>
              <option value="3">⭐⭐⭐ 普通</option>
              <option value="2">⭐⭐ 待加強</option>
              <option value="1">⭐ 不推薦</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">評論內容</label>
            <textarea
              name="content"
              className="form-control"
              rows={3}
              maxLength={200}
              placeholder="分享你的用餐體驗..."
            />
          </div>
          <button type="submit" className="btn">
            送出評論
          </button>
        </form>
      ) : (
        <div className="alert alert-info">
          👉 <Link href="/login">登入</Link>後即可發表評論
        </div>
      )}

      {comments.length === 0 ? (
        <p className="text-muted">尚無評論，成為第一位評論者吧！</p>
      ) : (
        comments.map((c) => (
          <div className="comment" key={c.commentId}>
            <div className="comment-header">
              <span>
                <strong>{c.user.userName}</strong>
              </span>
              <span>{c.commentDate.toLocaleString("zh-TW")}</span>
            </div>
            <div className="comment-rating">
              {"★".repeat(c.rating)}
              {"☆".repeat(5 - c.rating)}
            </div>
            <p style={{ marginTop: 6 }}>{c.content ?? ""}</p>
            {c.reply && (
              <div className="comment-reply">
                <strong>🏪 商家回覆：</strong>
                <br />
                {c.reply}
              </div>
            )}
          </div>
        ))
      )}
    </>
  );
}
