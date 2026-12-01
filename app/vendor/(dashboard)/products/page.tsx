import Link from "next/link";
import { requireVendor } from "@/lib/auth";
import { db } from "@/lib/db";
import { truncate } from "@/lib/constants";
import DeleteButton from "@/app/components/DeleteButton";
import { deleteProductAction } from "@/lib/actions/vendor";

export default async function VendorProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ msg?: string; stall?: string }>;
}) {
  const vendor = await requireVendor();
  const { msg, stall: stallParam } = await searchParams;
  const stallFilter = Number(stallParam || 0);

  const myStalls = await db.stall.findMany({
    where: { vendorId: vendor.vendorId },
    orderBy: { stallId: "asc" },
    select: { stallId: true, stallName: true },
  });

  if (myStalls.length === 0) {
    return (
      <>
        <h1 className="page-title">🍱 商品管理</h1>
        <div className="alert alert-info">
          請先<Link href="/vendor/stalls/new">新增一個攤位</Link>才能新增商品。
        </div>
      </>
    );
  }

  const products = await db.product.findMany({
    where: {
      stall: { vendorId: vendor.vendorId },
      ...(stallFilter > 0 ? { stallId: stallFilter } : {}),
    },
    include: { stall: { select: { stallName: true } } },
    orderBy: { productId: "desc" },
  });

  return (
    <>
      <h1 className="page-title">🍱 商品管理</h1>

      {msg === "deleted" && <div className="alert alert-success">商品已刪除</div>}
      {msg === "saved" && <div className="alert alert-success">商品已儲存</div>}

      <div className="filter-bar">
        <Link href="/vendor/products" className={`filter-tag ${stallFilter === 0 ? "active" : ""}`}>
          全部
        </Link>
        {myStalls.map((s) => (
          <Link
            key={s.stallId}
            href={`/vendor/products?stall=${s.stallId}`}
            className={`filter-tag ${stallFilter === s.stallId ? "active" : ""}`}
          >
            {s.stallName}
          </Link>
        ))}
      </div>

      <div className="mb-2">
        <Link href={`/vendor/products/new${stallFilter > 0 ? `?stallId=${stallFilter}` : ""}`} className="btn">
          ➕ 新增商品
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🍱</div>
          <p>還沒有商品</p>
        </div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>名稱</th>
              <th>攤位</th>
              <th>價格</th>
              <th>描述</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.productId}>
                <td>{p.productId}</td>
                <td>{p.productName}</td>
                <td>{p.stall.stallName}</td>
                <td>NT$ {p.price.toLocaleString()}</td>
                <td>{truncate(p.productDesc, 30)}</td>
                <td className="actions">
                  <Link href={`/vendor/products/${p.productId}/edit`} className="btn btn-sm">
                    編輯
                  </Link>
                  <DeleteButton
                    action={deleteProductAction}
                    hiddenFields={{ productId: p.productId }}
                    confirmMessage="確定要刪除這個商品嗎？"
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
