"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAdminAction } from "@/lib/actions/auth";

const LINKS = [
  { href: "/admin", label: "📊 總覽" },
  { href: "/admin/announcements", label: "📢 公告管理" },
  { href: "/admin/vendors", label: "🏪 商家審核" },
  { href: "/admin/users", label: "👤 使用者管理" },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      {LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={pathname === link.href ? "active" : ""}
        >
          {link.label}
        </Link>
      ))}
      <form action={logoutAdminAction}>
        <button type="submit" className="sidebar-logout-btn">
          🚪 登出
        </button>
      </form>
    </aside>
  );
}
