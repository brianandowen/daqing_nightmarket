import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import StallCard from "@/app/components/StallCard";
import type { StallWithStats } from "@/lib/stalls";

export default async function FavoritesPage() {
  const user = await requireUser();

  const favorites = await db.favorite.findMany({
    where: { userId: user.userId },
    orderBy: { favoriteId: "desc" },
    include: {
      stall: {
        include: {
          vendor: { select: { vendorName: true } },
          comments: { select: { rating: true } },
        },
      },
    },
  });

  const stalls: StallWithStats[] = favorites.map(({ stall: { comments, ...s } }) => {
    const commentCount = comments.length;
    const avgRating = commentCount
      ? Math.round((comments.reduce((sum, c) => sum + c.rating, 0) / commentCount) * 10) / 10
      : null;
    return { ...s, commentCount, avgRating };
  });

  return (
    <>
      <h1 className="page-title">❤️ 我的收藏</h1>
      <p className="text-muted mb-2">共 {stalls.length} 個攤位</p>

      {stalls.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">💔</div>
          <p>你還沒有收藏任何攤位</p>
          <Link href="/stalls" className="btn mt-2">
            去逛逛攤位 →
          </Link>
        </div>
      ) : (
        <div className="card-grid">
          {stalls.map((s) => (
            <StallCard key={s.stallId} stall={s} descLength={50} showOpenTime={false} />
          ))}
        </div>
      )}
    </>
  );
}
