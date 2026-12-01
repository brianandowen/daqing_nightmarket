"use server";

import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

const len = (s: string) => Array.from(s).length;

export type SaveState = { error?: string };

export async function saveAnnouncementAction(_prev: SaveState, formData: FormData): Promise<SaveState> {
  await requireAdmin();
  const editId = Number(formData.get("editId") || 0);
  const title = String(formData.get("title") || "").trim();
  const content = String(formData.get("content") || "").trim();

  if (!title || !content) return { error: "標題與內容為必填" };
  if (len(title) > 50) return { error: "標題不可超過 50 字" };
  if (len(content) > 500) return { error: "內容不可超過 500 字" };

  if (editId > 0) {
    await db.announcement.update({ where: { announceId: editId }, data: { title, content } });
  } else {
    await db.announcement.create({ data: { title, content } });
  }
  redirect("/admin/announcements?msg=saved");
}

export async function deleteAnnouncementAction(formData: FormData) {
  await requireAdmin();
  const announceId = Number(formData.get("announceId"));
  await db.announcement.delete({ where: { announceId } }).catch(() => {});
  redirect("/admin/announcements?msg=deleted");
}

const VENDOR_STATUSES = ["active", "pending", "rejected"];

export async function setVendorStatusAction(formData: FormData) {
  await requireAdmin();
  const vendorId = Number(formData.get("vendorId"));
  const action = String(formData.get("action") || "");
  if (vendorId > 0 && VENDOR_STATUSES.includes(action)) {
    await db.vendor.update({ where: { vendorId }, data: { vendorStatus: action } });
  }
  redirect("/admin/vendors?msg=updated");
}

export async function deleteVendorAction(formData: FormData) {
  await requireAdmin();
  const vendorId = Number(formData.get("vendorId"));
  await db.vendor.delete({ where: { vendorId } }).catch(() => {});
  redirect("/admin/vendors?msg=deleted");
}

export async function deleteUserAction(formData: FormData) {
  await requireAdmin();
  const userId = Number(formData.get("userId"));
  await db.user.delete({ where: { userId } }).catch(() => {});
  redirect("/admin/users?msg=deleted");
}
