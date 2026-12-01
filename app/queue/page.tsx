import { requireUser } from "@/lib/auth";
import QueueList from "./QueueList";

export default async function QueuePage({
  searchParams,
}: {
  searchParams: Promise<{ msg?: string }>;
}) {
  await requireUser();
  const { msg } = await searchParams;

  return (
    <>
      <h1 className="page-title">🎫 我的排隊</h1>

      {msg === "taken" && <div className="alert alert-success">抽號成功！請留意叫號狀態。</div>}
      {msg === "already" && <div className="alert alert-info">您已經在這個攤位排隊中囉。</div>}
      {msg === "cancelled" && <div className="alert alert-success">已取消排隊。</div>}

      <p className="text-muted mb-2">頁面每 6 秒自動更新，不需手動重整。</p>

      <QueueList />
    </>
  );
}
