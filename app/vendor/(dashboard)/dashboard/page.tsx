import Link from "next/link";
import { requireVendor } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function VendorDashboardPage() {
  const vendor = await requireVendor();

  const [stallCount, productCount, commentCount, unreplied] = await Promise.all([
    db.stall.count({ where: { vendorId: vendor.vendorId } }),
    db.product.count({ where: { stall: { vendorId: vendor.vendorId } } }),
    db.comment.count({ where: { stall: { vendorId: vendor.vendorId } } }),
    db.comment.count({ where: { stall: { vendorId: vendor.vendorId }, reply: null } }),
  ]);

  return (
    <>
      <h1 className="page-title">📊 商家儀表板</h1>
      <p className="text-muted mb-2">歡迎回來，{vendor.vendorName}</p>

      <div className="card-grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))" }}>
        <div className="card" style={{ padding: 20, textAlign: "center" }}>
          <div className="text-muted" style={{ fontSize: 13 }}>攤位數</div>
          <div style={{ fontSize: 32, fontWeight: "bold" }}>{stallCount}</div>
        </div>
        <div className="card" style={{ padding: 20, textAlign: "center" }}>
          <div className="text-muted" style={{ fontSize: 13 }}>商品數</div>
          <div style={{ fontSize: 32, fontWeight: "bold" }}>{productCount}</div>
        </div>
        <div className="card" style={{ padding: 20, textAlign: "center" }}>
          <div className="text-muted" style={{ fontSize: 13 }}>評論數</div>
          <div style={{ fontSize: 32, fontWeight: "bold" }}>{commentCount}</div>
        </div>
        <div className="card" style={{ padding: 20, textAlign: "center" }}>
          <div className="text-muted" style={{ fontSize: 13 }}>待回覆評論數</div>
          <div style={{ fontSize: 32, fontWeight: "bold", color: unreplied > 0 ? "var(--danger)" : "inherit" }}>
            {unreplied}
          </div>
        </div>
      </div>

      <h2 className="section-title">⚡ 快速操作</h2>
      <div className="actions">
        <Link href="/vendor/stalls/new" className="btn">➕ 新增攤位</Link>
        <Link href="/vendor/stalls" className="btn btn-secondary">🏪 管理攤位</Link>
        <Link href="/vendor/products" className="btn btn-secondary">🍱 管理商品</Link>
        <Link href="/vendor/comments" className="btn btn-secondary">💬 回覆評論</Link>
      </div>
    </>
  );
}
