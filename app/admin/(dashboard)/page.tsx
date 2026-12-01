import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function AdminOverviewPage() {
  const admin = await requireAdmin();

  const [userCount, vendorCount, pendingCount, stallCount, productCount, commentCount, announceCount] =
    await Promise.all([
      db.user.count(),
      db.vendor.count(),
      db.vendor.count({ where: { vendorStatus: "pending" } }),
      db.stall.count(),
      db.product.count(),
      db.comment.count(),
      db.announcement.count(),
    ]);

  const stats: { label: string; value: number; danger?: boolean }[] = [
    { label: "👤 使用者數", value: userCount },
    { label: "🏪 商家數", value: vendorCount },
    { label: "⏳ 待審核商家", value: pendingCount, danger: pendingCount > 0 },
    { label: "🍜 攤位總數", value: stallCount },
    { label: "🍱 商品數", value: productCount },
    { label: "💬 評論數", value: commentCount },
    { label: "📢 公告數", value: announceCount },
  ];

  return (
    <>
      <h1 className="page-title">⚙️ 管理員總覽</h1>
      <p className="text-muted mb-2">歡迎回來，{admin.adminName}</p>

      <div className="card-grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(160px,1fr))" }}>
        {stats.map((s) => (
          <div className="card" style={{ padding: 20, textAlign: "center" }} key={s.label}>
            <div className="text-muted" style={{ fontSize: 13 }}>{s.label}</div>
            <div
              style={{
                fontSize: 32,
                fontWeight: "bold",
                color: s.danger ? "var(--danger)" : s.value > 0 && s.label.includes("待審核") ? "var(--success)" : "inherit",
              }}
            >
              {s.value}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
