import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { truncate } from "@/lib/constants";
import DeleteButton from "@/app/components/DeleteButton";
import { deleteAnnouncementAction } from "@/lib/actions/admin";
import AnnouncementForm from "@/app/admin/components/AnnouncementForm";
import Link from "next/link";

export default async function AdminAnnouncementsPage({
  searchParams,
}: {
  searchParams: Promise<{ msg?: string; edit?: string }>;
}) {
  await requireAdmin();
  const { msg, edit } = await searchParams;
  const editId = Number(edit || 0);

  const editing = editId > 0 ? await db.announcement.findUnique({ where: { announceId: editId } }) : null;

  const announcements = await db.announcement.findMany({ orderBy: { publishDate: "desc" } });

  return (
    <>
      <h1 className="page-title">📢 公告管理</h1>

      {msg === "deleted" && <div className="alert alert-success">公告已刪除</div>}
      {msg === "saved" && <div className="alert alert-success">公告已儲存</div>}

      <AnnouncementForm editing={editing ?? undefined} />

      {announcements.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📢</div>
          <p>還沒有公告</p>
        </div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>標題</th>
              <th>內容</th>
              <th>發布時間</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {announcements.map((a) => (
              <tr key={a.announceId}>
                <td>{a.announceId}</td>
                <td>{a.title}</td>
                <td>{truncate(a.content, 50)}</td>
                <td>{a.publishDate.toLocaleString("zh-TW")}</td>
                <td className="actions">
                  <Link href={`/admin/announcements?edit=${a.announceId}`} className="btn btn-sm">
                    編輯
                  </Link>
                  <DeleteButton
                    action={deleteAnnouncementAction}
                    hiddenFields={{ announceId: a.announceId }}
                    confirmMessage="確定要刪除這則公告嗎？"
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
