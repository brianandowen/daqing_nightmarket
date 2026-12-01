import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import DeleteButton from "@/app/components/DeleteButton";
import { deleteUserAction } from "@/lib/actions/admin";

export default async function AdminUsersPage({
  searchParams,
}: {
  searchParams: Promise<{ msg?: string; q?: string }>;
}) {
  await requireAdmin();
  const { msg, q } = await searchParams;
  const keyword = (q ?? "").trim();

  const users = await db.user.findMany({
    where: keyword
      ? {
          OR: [
            { userName: { contains: keyword, mode: "insensitive" } },
            { userEmail: { contains: keyword, mode: "insensitive" } },
          ],
        }
      : undefined,
    include: { _count: { select: { comments: true, favorites: true } } },
    orderBy: { userId: "desc" },
  });

  return (
    <>
      <h1 className="page-title">👤 使用者管理</h1>

      {msg === "deleted" && <div className="alert alert-success">使用者已刪除</div>}

      <form className="filter-bar" method="get" action="/admin/users">
        <input type="text" name="q" className="search-input" placeholder="用名稱或 Email 搜尋..." defaultValue={keyword} />
        <button type="submit" className="btn btn-sm">🔍 搜尋</button>
        {keyword && (
          <Link href="/admin/users" className="btn btn-sm btn-secondary">
            清除
          </Link>
        )}
      </form>

      {users.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">👤</div>
          <p>沒有符合條件的使用者</p>
        </div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>名稱</th>
              <th>Email</th>
              <th>角色</th>
              <th>評論數</th>
              <th>收藏數</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.userId}>
                <td>{u.userId}</td>
                <td>{u.userName}</td>
                <td>{u.userEmail}</td>
                <td>
                  <span className="badge">{u.userRole}</span>
                </td>
                <td>{u._count.comments}</td>
                <td>{u._count.favorites}</td>
                <td className="actions">
                  <DeleteButton
                    action={deleteUserAction}
                    hiddenFields={{ userId: u.userId }}
                    confirmMessage="確定要刪除這個使用者嗎？會連帶刪除該使用者所有評論與收藏！"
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
