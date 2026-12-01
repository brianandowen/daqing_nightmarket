import { redirect } from "next/navigation";
import { requireVendor } from "@/lib/auth";
import { db } from "@/lib/db";
import ProductForm from "@/app/vendor/components/ProductForm";

export default async function NewProductPage({
  searchParams,
}: {
  searchParams: Promise<{ stallId?: string }>;
}) {
  const vendor = await requireVendor();
  const { stallId } = await searchParams;

  const myStalls = await db.stall.findMany({
    where: { vendorId: vendor.vendorId },
    orderBy: { stallId: "asc" },
    select: { stallId: true, stallName: true },
  });
  if (myStalls.length === 0) redirect("/vendor/products");

  return (
    <>
      <h1 className="page-title">➕ 新增商品</h1>
      <ProductForm myStalls={myStalls} defaultStallId={stallId ? Number(stallId) : undefined} />
    </>
  );
}
