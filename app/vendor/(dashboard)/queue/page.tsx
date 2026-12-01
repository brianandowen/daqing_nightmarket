import Link from "next/link";
import { requireVendor } from "@/lib/auth";
import { db } from "@/lib/db";
import { callNextAction, markDoneAction } from "@/lib/actions/vendor";

export default async function VendorQueuePage({
  searchParams,
}: {
  searchParams: Promise<{ stall?: string }>;
}) {
  const vendor = await requireVendor();
  const { stall: stallParam } = await searchParams;

  const myStalls = await db.stall.findMany({
    where: { vendorId: vendor.vendorId },
    orderBy: { stallId: "asc" },
    select: { stallId: true, stallName: true },
  });

  if (myStalls.length === 0) {
    return (
      <>
        <h1 className="page-title">🔔 叫號管理</h1>
        <div className="alert alert-info">
          請先新增一個攤位才能使用叫號功能。<Link href="/vendor/stalls/new">立刻新增攤位 →</Link>
        </div>
      </>
    );
  }

  const selectedStall = Number(stallParam || myStalls[0].stallId);
  const valid = myStalls.some((s) => s.stallId === selectedStall);

  let waiting: { queueId: number; queueNumber: number; createdAt: Date; user: { userName: string } }[] = [];
  let called: { queueId: number; queueNumber: number; user: { userName: string } }[] = [];
  let nowCalling = 0;

  if (valid) {
    [waiting, called] = await Promise.all([
      db.queue.findMany({
        where: { stallId: selectedStall, status: "waiting" },
        include: { user: { select: { userName: true } } },
        orderBy: { queueNumber: "asc" },
      }),
      db.queue.findMany({
        where: { stallId: selectedStall, status: "called" },
        include: { user: { select: { userName: true } } },
        orderBy: { queueNumber: "asc" },
      }),
    ]);
    const agg = await db.queue.aggregate({
      where: { stallId: selectedStall, status: "called" },
      _max: { queueNumber: true },
    });
    nowCalling = agg._max.queueNumber ?? 0;
  }

  return (
    <>
      <h1 className="page-title">🔔 叫號管理</h1>

      <div className="filter-bar">
        {myStalls.map((s) => (
          <Link
            key={s.stallId}
            href={`/vendor/queue?stall=${s.stallId}`}
            className={`filter-tag ${selectedStall === s.stallId ? "active" : ""}`}
          >
            {s.stallName}
          </Link>
        ))}
      </div>

      <div className="card" style={{ padding: 24, textAlign: "center", marginBottom: 20 }}>
        <div style={{ fontSize: 14, color: "#999" }}>目前叫到號碼</div>
        <div style={{ fontSize: 56, fontWeight: "bold", color: "#d63031", lineHeight: 1.2 }}>{nowCalling}</div>
        <form action={callNextAction} style={{ marginTop: 12 }}>
          <input type="hidden" name="stallId" value={selectedStall} />
          <button
            type="submit"
            className="btn"
            disabled={waiting.length === 0}
            style={waiting.length === 0 ? { opacity: 0.5, cursor: "not-allowed" } : undefined}
          >
            🔔 叫下一號
          </button>
          {waiting.length === 0 && (
            <p className="text-muted" style={{ marginTop: 8, fontSize: 13 }}>
              目前沒有等待中的客人
            </p>
          )}
        </form>
      </div>

      <h2 className="section-title">📢 已叫號（進行中）</h2>
      {called.length === 0 ? (
        <p className="text-muted mb-2">沒有進行中的號碼</p>
      ) : (
        <table className="table mb-2">
          <thead>
            <tr>
              <th>號碼</th>
              <th>會員</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {called.map((c) => (
              <tr key={c.queueId}>
                <td style={{ fontSize: 20, fontWeight: "bold", color: "#00b894" }}>{c.queueNumber}</td>
                <td>{c.user.userName}</td>
                <td>
                  <form action={markDoneAction} style={{ display: "inline" }}>
                    <input type="hidden" name="stallId" value={selectedStall} />
                    <input type="hidden" name="queueId" value={c.queueId} />
                    <button type="submit" className="btn btn-sm btn-success">
                      ✓ 完成取餐
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <h2 className="section-title">⏳ 等待中（{waiting.length} 組）</h2>
      {waiting.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🎫</div>
          <p>目前沒有人在排隊</p>
        </div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>順序</th>
              <th>號碼</th>
              <th>會員</th>
              <th>抽號時間</th>
            </tr>
          </thead>
          <tbody>
            {waiting.map((w, i) => (
              <tr key={w.queueId}>
                <td>{i + 1}</td>
                <td style={{ fontSize: 20, fontWeight: "bold", color: "#d63031" }}>{w.queueNumber}</td>
                <td>{w.user.userName}</td>
                <td style={{ fontSize: 13, color: "#666" }}>{w.createdAt.toLocaleString("zh-TW")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
