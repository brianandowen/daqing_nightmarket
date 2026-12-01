import { db } from "@/lib/db";

/** Active stalls joined with vendor name + derived rating stats (comment count / avg rating). */
export async function getActiveStallsWithStats(opts?: { category?: string; keyword?: string }) {
  const stalls = await db.stall.findMany({
    where: {
      status: "active",
      ...(opts?.category ? { category: opts.category } : {}),
      ...(opts?.keyword
        ? {
            OR: [
              { stallName: { contains: opts.keyword, mode: "insensitive" } },
              { description: { contains: opts.keyword, mode: "insensitive" } },
            ],
          }
        : {}),
    },
    include: {
      vendor: { select: { vendorName: true } },
      comments: { select: { rating: true } },
    },
    orderBy: { stallId: "desc" },
  });

  return stalls.map(({ comments, ...s }) => {
    const commentCount = comments.length;
    const avgRating = commentCount
      ? Math.round((comments.reduce((sum, c) => sum + c.rating, 0) / commentCount) * 10) / 10
      : null;
    return { ...s, commentCount, avgRating };
  });
}

export type StallWithStats = Awaited<ReturnType<typeof getActiveStallsWithStats>>[number];
