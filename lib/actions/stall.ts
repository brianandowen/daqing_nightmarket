"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";

export async function toggleFavoriteAction(formData: FormData) {
  const user = await requireUser();
  const stallId = Number(formData.get("stallId"));
  if (!stallId || stallId <= 0) redirect("/stalls");

  const stall = await db.stall.findUnique({ where: { stallId } });
  if (!stall) redirect("/stalls");

  const existing = await db.favorite.findUnique({
    where: { userId_stallId: { userId: user.userId, stallId } },
  });
  if (existing) {
    await db.favorite.delete({ where: { favoriteId: existing.favoriteId } });
  } else {
    await db.favorite.create({ data: { userId: user.userId, stallId } });
  }
  revalidatePath(`/stalls/${stallId}`);
  redirect(`/stalls/${stallId}`);
}

export async function submitCommentAction(formData: FormData) {
  const user = await requireUser();
  const stallId = Number(formData.get("stallId"));
  const rating = Number(formData.get("rating"));
  let content = String(formData.get("content") || "").trim();

  if (!stallId || stallId <= 0 || rating < 1 || rating > 5) redirect("/stalls");
  if (Array.from(content).length > 200) content = Array.from(content).slice(0, 200).join("");

  const stall = await db.stall.findUnique({ where: { stallId } });
  if (!stall) redirect("/stalls");

  await db.comment.create({
    data: { userId: user.userId, stallId, rating, content: content || null },
  });
  revalidatePath(`/stalls/${stallId}`);
  redirect(`/stalls/${stallId}#comments`);
}
