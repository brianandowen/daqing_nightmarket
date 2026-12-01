import Link from "next/link";
import { db } from "@/lib/db";
import { getActiveStallsWithStats } from "@/lib/stalls";
import { CATEGORIES } from "@/lib/constants";
import StallCard from "@/app/components/StallCard";

export default async function HomePage() {
  const announcements = await db.announcement.findMany({
    orderBy: { publishDate: "desc" },
    take: 5,
  });

  const stalls = (await getActiveStallsWithStats())
    .sort((a, b) => b.commentCount - a.commentCount || b.stallId - a.stallId)
    .slice(0, 6);

  return (
    <>
      <h1 className="page-title">🏮 歡迎來到大慶夜市</h1>
      <p className="text-muted mb-2">探索台中南區最有人氣的夜市美食，找到屬於你的口袋名單。</p>

      <div className="announcement-list">
        <h2 className="section-title" style={{ marginTop: 0 }}>
          📢 最新公告
        </h2>
        {announcements.length === 0 ? (
          <p className="text-muted">目前沒有公告</p>
        ) : (
          announcements.map((a) => (
            <div className="announcement-item" key={a.announceId}>
              <div className="announcement-title">{a.title}</div>
              <p style={{ fontSize: 14, color: "#636e72", margin: "4px 0" }}>{a.content}</p>
              <div className="announcement-date">{a.publishDate.toLocaleString("zh-TW")}</div>
            </div>
          ))
        )}
      </div>

      <h2 className="section-title">🍽️ 類別導覽</h2>
      <div className="filter-bar">
        {CATEGORIES.map((cat) => (
          <Link key={cat} href={`/stalls?category=${encodeURIComponent(cat)}`} className="filter-tag">
            {cat}
          </Link>
        ))}
      </div>

      <h2 className="section-title">🔥 人氣攤位</h2>
      {stalls.length === 0 ? (
        <p className="text-muted">目前沒有上架的攤位</p>
      ) : (
        <div className="card-grid">
          {stalls.map((s) => (
            <StallCard key={s.stallId} stall={s} descLength={40} />
          ))}
        </div>
      )}

      <div className="text-center mt-2">
        <Link href="/stalls" className="btn">
          查看所有攤位 →
        </Link>
      </div>
    </>
  );
}
