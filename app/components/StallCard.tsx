import Link from "next/link";
import { truncate } from "@/lib/constants";
import type { StallWithStats } from "@/lib/stalls";

export default function StallCard({
  stall,
  descLength = 50,
  showOpenTime = true,
  showNoRatingFallback = false,
}: {
  stall: StallWithStats;
  descLength?: number;
  showOpenTime?: boolean;
  showNoRatingFallback?: boolean;
}) {
  return (
    <Link href={`/stalls/${stall.stallId}`} style={{ color: "inherit" }}>
      <div className="card">
        {stall.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="card-img" src={stall.imageUrl} alt={stall.stallName} />
        ) : (
          <div className="card-img-placeholder">🍜</div>
        )}
        <div className="card-body">
          <div className="card-title">{stall.stallName}</div>
          <div className="card-meta">
            <span className="badge">{stall.category}</span>
            {stall.avgRating ? (
              <span style={{ marginLeft: 8 }}>
                ⭐ {stall.avgRating} ({stall.commentCount})
              </span>
            ) : showNoRatingFallback ? (
              <span style={{ marginLeft: 8, color: "#aaa" }}>尚無評論</span>
            ) : null}
          </div>
          <p className="card-desc">{truncate(stall.description, descLength)}</p>
          {showOpenTime && (
            <p className="card-meta" style={{ marginTop: 8 }}>
              🕒 {stall.openTime ?? "—"}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
