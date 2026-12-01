"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutVendorAction } from "@/lib/actions/auth";

const LINKS = [
  { href: "/vendor/dashboard", label: "📊 儀表板" },
  { href: "/vendor/stalls", label: "🏪 攤位管理" },
  { href: "/vendor/products", label: "🍱 商品管理" },
  { href: "/vendor/comments", label: "💬 評論回覆" },
  { href: "/vendor/queue", label: "🔔 叫號管理" },
];

export default function VendorSidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      {LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={pathname.startsWith(link.href) ? "active" : ""}
        >
          {link.label}
        </Link>
      ))}
      <form action={logoutVendorAction}>
        <button type="submit" className="sidebar-logout-btn">
          🚪 登出
        </button>
      </form>
    </aside>
  );
}
