import { redirect } from "next/navigation";
import { requireVendor } from "@/lib/auth";
import { db } from "@/lib/db";
import ProductForm from "@/app/vendor/components/ProductForm";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const vendor = await requireVendor();
  const { id } = await params;
  const productId = Number(id);

  const myStalls = await db.stall.findMany({
    where: { vendorId: vendor.vendorId },
    orderBy: { stallId: "asc" },
    select: { stallId: true, stallName: true },
  });
  if (myStalls.length === 0) redirect("/vendor/products");

  const product = await db.product.findFirst({
    where: { productId, stall: { vendorId: vendor.vendorId } },
  });
  if (!product) redirect("/vendor/products");

  return (
    <>
      <h1 className="page-title">✏️ 編輯商品</h1>
      <ProductForm product={product} myStalls={myStalls} />
    </>
  );
}
