import { redirect } from "next/navigation";
import { requireVendor } from "@/lib/auth";
import { db } from "@/lib/db";
import StallForm from "@/app/vendor/components/StallForm";

export default async function EditStallPage({ params }: { params: Promise<{ id: string }> }) {
  const vendor = await requireVendor();
  const { id } = await params;
  const stallId = Number(id);

  const stall = await db.stall.findFirst({ where: { stallId, vendorId: vendor.vendorId } });
  if (!stall) redirect("/vendor/stalls");

  return (
    <>
      <h1 className="page-title">✏️ 編輯攤位</h1>
      <StallForm stall={stall} />
    </>
  );
}
