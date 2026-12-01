import { requireAdmin } from "@/lib/auth";
import AdminSidebar from "@/app/admin/components/AdminSidebar";

export default async function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();

  return (
    <div className="layout-sidebar">
      <AdminSidebar />
      <div>{children}</div>
    </div>
  );
}
