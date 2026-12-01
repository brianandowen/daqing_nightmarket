import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import DeleteButton from "@/app/components/DeleteButton";
import { deleteVendorAction, setVendorStatusAction } from "@/lib/actions/admin";

const STATUS_ORDER: Record<string, number> = { pending: 0, active: 1 };

export default async function AdminVendorsPage({
  searchParams,
}: {
  searchParams: Promise<{ msg?: string; filter?: string }>;
}) {
  await requireAdmin();
  const { msg, filter: filterParam } = await searchParams;
  const filter = ["all", "pending", "active", "rejected"].includes(filterParam || "") ? filterParam! : "all";

  const vendors = await db.vendor.findMany({
    where: filter !== "all" ? { vendorStatus: filter } : undefined,
    include: { _count: { select: { stalls: true } } },
  });
  vendors.sort((a, b) => {
    const oa = STATUS_ORDER[a.vendorStatus] ?? 2;
    const ob = STATUS_ORDER[b.vendorStatus] ?? 2;
    return oa - ob || b.vendorId - a.vendorId;
  });

  return (
    <>
      <h1 className="page-title">🏪 商家審核</h1>

      {msg === "updated" && <div className="alert alert-success">狀態已更新</div>}
      {msg === "deleted" && <div className="alert alert-success">商家已刪除</div>}

      <div className="filter-bar">
        {(["all", "pending", "active", "rejected"] as const).map((f) => (
          <Link key={f} href={`/admin/vendors?filter=${f}`} className={`filter-tag ${filter === f ? "active" : ""}`}>
            {f === "all" ? "全部" : f === "pending" ? "待審核" : f === "active" ? "已通過" : "已拒絕"}
          </Link>
        ))}
      </div>

      {vendors.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🏪</div>
          <p>沒有符合條件的商家</p>
        </div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>名稱</th>
              <th>Email</th>
              <th>電話</th>
              <th>攤位數</th>
              <th>狀態</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {vendors.map((v) => (
              <tr key={v.vendorId}>
                <td>{v.vendorId}</td>
                <td>{v.vendorName}</td>
                <td>{v.vendorEmail ?? "—"}</td>
                <td>{v.vendorPhone ?? "—"}</td>
                <td>{v._count.stalls}</td>
                <td>
                  {v.vendorStatus === "active" ? (
                    <span style={{ color: "var(--success)" }}>✅ 已通過</span>
                  ) : v.vendorStatus === "pending" ? (
                    <span style={{ color: "#e67e22" }}>⏳ 待審核</span>
                  ) : (
                    <span style={{ color: "var(--danger)" }}>❌ 已拒絕</span>
                  )}
                </td>
                <td className="actions">
                  {v.vendorStatus !== "active" && (
                    <form action={setVendorStatusAction} style={{ display: "inline" }}>
                      <input type="hidden" name="vendorId" value={v.vendorId} />
                      <input type="hidden" name="action" value="active" />
                      <button type="submit" className="btn btn-sm btn-success">通過</button>
                    </form>
                  )}
                  {v.vendorStatus !== "rejected" && (
                    <DeleteButton
                      action={setVendorStatusAction}
                      hiddenFields={{ vendorId: v.vendorId, action: "rejected" }}
                      confirmMessage="確定要拒絕這個商家嗎？"
                      label="拒絕"
                      className="btn btn-sm btn-secondary"
                    />
                  )}
                  <DeleteButton
                    action={deleteVendorAction}
                    hiddenFields={{ vendorId: v.vendorId }}
                    confirmMessage="確定要刪除這個商家嗎？會連帶刪除該商家所有攤位、商品、相關評論與收藏紀錄，無法復原！"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
