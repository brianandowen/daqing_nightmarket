import Link from "next/link";
import { requireVendor } from "@/lib/auth";
import { db } from "@/lib/db";
import DeleteButton from "@/app/components/DeleteButton";
import { deleteStallAction } from "@/lib/actions/vendor";

export default async function VendorStallsPage({
  searchParams,
}: {
  searchParams: Promise<{ msg?: string }>;
}) {
  const vendor = await requireVendor();
  const { msg } = await searchParams;

  const stalls = await db.stall.findMany({
    where: { vendorId: vendor.vendorId },
    orderBy: { stallId: "desc" },
    include: { _count: { select: { products: true, comments: true } } },
  });

  return (
    <>
      <h1 className="page-title">🏪 攤位管理</h1>

      {msg === "deleted" && <div className="alert alert-success">攤位已刪除</div>}
      {msg === "saved" && <div className="alert alert-success">攤位已儲存</div>}

      <div className="mb-2">
        <Link href="/vendor/stalls/new" className="btn">➕ 新增攤位</Link>
      </div>

      {stalls.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🏪</div>
          <p>你還沒有任何攤位</p>
        </div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>名稱</th>
              <th>類別</th>
              <th>商品數</th>
              <th>評論數</th>
              <th>狀態</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {stalls.map((s) => (
              <tr key={s.stallId}>
                <td>{s.stallId}</td>
                <td>{s.stallName}</td>
                <td>{s.category}</td>
                <td>{s._count.products}</td>
                <td>{s._count.comments}</td>
                <td>
                  {s.status === "active" ? (
                    <span style={{ color: "var(--success)" }}>● 上架中</span>
                  ) : (
                    <span style={{ color: "#999" }}>● 下架</span>
                  )}
                </td>
                <td className="actions">
                  <Link href={`/stalls/${s.stallId}`} target="_blank" className="btn btn-sm btn-secondary">
                    預覽
                  </Link>
                  <Link href={`/vendor/stalls/${s.stallId}/edit`} className="btn btn-sm">
                    編輯
                  </Link>
                  <DeleteButton
                    action={deleteStallAction}
                    hiddenFields={{ stallId: s.stallId }}
                    confirmMessage="確定要刪除這個攤位嗎？相關的商品、評論、收藏也會一起被刪除！"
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
