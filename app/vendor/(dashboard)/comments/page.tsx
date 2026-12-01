import Link from "next/link";
import { requireVendor } from "@/lib/auth";
import { db } from "@/lib/db";
import { replyCommentAction } from "@/lib/actions/vendor";

export default async function VendorCommentsPage({
  searchParams,
}: {
  searchParams: Promise<{ msg?: string; filter?: string }>;
}) {
  const vendor = await requireVendor();
  const { msg, filter: filterParam } = await searchParams;
  const filter = ["all", "unreplied", "replied"].includes(filterParam || "") ? filterParam! : "all";

  const comments = await db.comment.findMany({
    where: {
      stall: { vendorId: vendor.vendorId },
      ...(filter === "unreplied" ? { reply: null } : {}),
      ...(filter === "replied" ? { reply: { not: null } } : {}),
    },
    include: { stall: { select: { stallName: true } }, user: { select: { userName: true } } },
    orderBy: { commentDate: "desc" },
  });

  return (
    <>
      <h1 className="page-title">💬 評論回覆</h1>

      {msg === "replied" && <div className="alert alert-success">回覆已送出</div>}

      <div className="filter-bar">
        <Link href="/vendor/comments" className={`filter-tag ${filter === "all" ? "active" : ""}`}>
          全部
        </Link>
        <Link href="/vendor/comments?filter=unreplied" className={`filter-tag ${filter === "unreplied" ? "active" : ""}`}>
          未回覆
        </Link>
        <Link href="/vendor/comments?filter=replied" className={`filter-tag ${filter === "replied" ? "active" : ""}`}>
          已回覆
        </Link>
      </div>

      {comments.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">💬</div>
          <p>沒有符合條件的評論</p>
        </div>
      ) : (
        comments.map((c) => (
          <div className="comment" key={c.commentId}>
            <div className="comment-header">
              <span>
                <strong>{c.user.userName}</strong> <span className="badge">{c.stall.stallName}</span>
              </span>
              <span>{c.commentDate.toLocaleString("zh-TW")}</span>
            </div>
            <div className="comment-rating">
              {"★".repeat(c.rating)}
              {"☆".repeat(5 - c.rating)}
            </div>
            <p style={{ marginTop: 6 }}>{c.content ?? "（無文字內容）"}</p>

            <form action={replyCommentAction} className="mt-2">
              <input type="hidden" name="commentId" value={c.commentId} />
              <div className="form-group">
                <textarea
                  name="reply"
                  className="form-control"
                  rows={2}
                  maxLength={300}
                  placeholder="輸入回覆..."
                  defaultValue={c.reply ?? ""}
                />
              </div>
              <div className="actions">
                <button type="submit" className="btn btn-sm">送出回覆</button>
              </div>
            </form>
            {c.reply && (
              <form action={replyCommentAction} className="mt-2">
                <input type="hidden" name="commentId" value={c.commentId} />
                <input type="hidden" name="reply" value="" />
                <button type="submit" className="btn btn-sm btn-secondary">刪除回覆</button>
              </form>
            )}
          </div>
        ))
      )}
    </>
  );
}
