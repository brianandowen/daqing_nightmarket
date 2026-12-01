import Link from "next/link";
import { getActiveStallsWithStats } from "@/lib/stalls";
import { CATEGORIES } from "@/lib/constants";
import StallCard from "@/app/components/StallCard";

export default async function StallsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const { category = "", q = "" } = await searchParams;
  const keyword = q.trim();

  const stalls = await getActiveStallsWithStats({
    category: category || undefined,
    keyword: keyword || undefined,
  });

  return (
    <>
      <h1 className="page-title">🍜 攤位列表</h1>

      <form className="filter-bar" method="get" action="/stalls">
        <input
          type="text"
          name="q"
          className="search-input"
          placeholder="搜尋攤位名稱..."
          defaultValue={keyword}
        />
        {category !== "" && <input type="hidden" name="category" value={category} />}
        <button type="submit" className="btn btn-sm">
          🔍 搜尋
        </button>
      </form>

      <div className="filter-bar">
        <Link href="/stalls" className={`filter-tag ${category === "" ? "active" : ""}`}>
          全部
        </Link>
        {CATEGORIES.map((cat) => (
          <Link
            key={cat}
            href={`/stalls?category=${encodeURIComponent(cat)}`}
            className={`filter-tag ${category === cat ? "active" : ""}`}
          >
            {cat}
          </Link>
        ))}
      </div>

      <p className="text-muted mb-2">共 {stalls.length} 個攤位</p>

      {stalls.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">😅</div>
          <p>找不到符合條件的攤位</p>
        </div>
      ) : (
        <div className="card-grid">
          {stalls.map((s) => (
            <StallCard key={s.stallId} stall={s} descLength={50} showNoRatingFallback />
          ))}
        </div>
      )}
    </>
  );
}
