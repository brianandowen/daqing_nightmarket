import { requireVendor } from "@/lib/auth";
import VendorSidebar from "@/app/vendor/components/VendorSidebar";

export default async function VendorDashboardLayout({ children }: { children: React.ReactNode }) {
  await requireVendor();

  return (
    <div className="layout-sidebar">
      <VendorSidebar />
      <div>{children}</div>
    </div>
  );
}
