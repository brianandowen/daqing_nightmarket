"use server";

import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireVendor } from "@/lib/auth";
import { CATEGORIES } from "@/lib/constants";

const len = (s: string) => Array.from(s).length;

export type SaveState = { error?: string };

export async function saveStallAction(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const vendor = await requireVendor();
  const stallId = Number(formData.get("stallId") || 0);
  const stallName = String(formData.get("stallName") || "").trim();
  const category = String(formData.get("category") || "");
  const description = String(formData.get("description") || "").trim();
  const openTime = String(formData.get("openTime") || "").trim();
  const imageUrl = String(formData.get("imageUrl") || "").trim();
  const status = String(formData.get("status") || "active");

  if (!stallName || !category) return { error: "攤位名稱與類別為必填" };
  if (!(CATEGORIES as readonly string[]).includes(category)) return { error: "無效的類別" };
  if (!["active", "inactive"].includes(status)) return { error: "無效的狀態" };

  const data = {
    stallName,
    category,
    description: description || null,
    openTime: openTime || null,
    imageUrl: imageUrl || null,
    status,
  };

  if (stallId > 0) {
    await db.stall.updateMany({ where: { stallId, vendorId: vendor.vendorId }, data });
  } else {
    await db.stall.create({ data: { ...data, vendorId: vendor.vendorId } });
  }
  redirect("/vendor/stalls?msg=saved");
}

export async function deleteStallAction(formData: FormData) {
  const vendor = await requireVendor();
  const stallId = Number(formData.get("stallId"));
  await db.stall.deleteMany({ where: { stallId, vendorId: vendor.vendorId } });
  redirect("/vendor/stalls?msg=deleted");
}

export async function saveProductAction(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const vendor = await requireVendor();
  const productId = Number(formData.get("productId") || 0);
  const stallId = Number(formData.get("stallId") || 0);
  const productName = String(formData.get("productName") || "").trim();
  const price = Number(formData.get("price"));
  const productDesc = String(formData.get("productDesc") || "").trim();
  const imageUrl = String(formData.get("imageUrl") || "").trim();

  const myStalls = await db.stall.findMany({
    where: { vendorId: vendor.vendorId },
    select: { stallId: true },
  });
  if (!myStalls.some((s) => s.stallId === stallId)) return { error: "無效的攤位" };
  if (!productName || !(price >= 0)) return { error: "商品名稱與價格為必填，且價格不可為負" };

  const data = { stallId, productName, price, productDesc: productDesc || null, imageUrl: imageUrl || null };

  if (productId > 0) {
    // Ownership re-checked via the vendor's own stall list above (the original
    // PHP's UPDATE only checked `WHERE productId = ?` with no vendor scoping,
    // which let a vendor edit another vendor's product by guessing its id —
    // closed here since this app is now open on the public internet, not a
    // local classroom demo).
    const owned = await db.product.findFirst({ where: { productId, stall: { vendorId: vendor.vendorId } } });
    if (!owned) redirect("/vendor/products");
    await db.product.update({ where: { productId }, data });
  } else {
    await db.product.create({ data });
  }
  redirect("/vendor/products?msg=saved");
}

export async function deleteProductAction(formData: FormData) {
  const vendor = await requireVendor();
  const productId = Number(formData.get("productId"));
  await db.product.deleteMany({ where: { productId, stall: { vendorId: vendor.vendorId } } });
  redirect("/vendor/products?msg=deleted");
}

export async function replyCommentAction(formData: FormData) {
  const vendor = await requireVendor();
  const commentId = Number(formData.get("commentId"));
  let reply = String(formData.get("reply") || "").trim();
  if (len(reply) > 300) reply = Array.from(reply).slice(0, 300).join("");

  await db.comment.updateMany({
    where: { commentId, stall: { vendorId: vendor.vendorId } },
    data: { reply: reply || null },
  });
  redirect("/vendor/comments?msg=replied");
}

export async function callNextAction(formData: FormData) {
  const vendor = await requireVendor();
  const stallId = Number(formData.get("stallId"));
  const owned = await db.stall.findFirst({ where: { stallId, vendorId: vendor.vendorId } });
  if (owned) {
    const next = await db.queue.findFirst({ where: { stallId, status: "waiting" }, orderBy: { queueNumber: "asc" } });
    if (next) await db.queue.update({ where: { queueId: next.queueId }, data: { status: "called" } });
  }
  redirect(`/vendor/queue?stall=${stallId}`);
}

export async function markDoneAction(formData: FormData) {
  const vendor = await requireVendor();
  const stallId = Number(formData.get("stallId"));
  const queueId = Number(formData.get("queueId"));
  const owned = await db.stall.findFirst({ where: { stallId, vendorId: vendor.vendorId } });
  if (owned && queueId > 0) {
    await db.queue.updateMany({ where: { queueId, stallId, status: "called" }, data: { status: "done" } });
  }
  redirect(`/vendor/queue?stall=${stallId}`);
}
