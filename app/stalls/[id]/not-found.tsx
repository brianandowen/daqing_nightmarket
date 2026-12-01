import Link from "next/link";

export default function StallNotFound() {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">😢</div>
      <p>找不到此攤位</p>
      <Link href="/stalls" className="btn mt-2">
        返回攤位列表
      </Link>
    </div>
  );
}
