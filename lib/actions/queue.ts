"use server";

import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { Prisma } from "@/app/generated/prisma/client";
import { requireUser } from "@/lib/auth";

/** Draws a ticket: number = current max for that stall + 1, unique per stall (retried on clash). */
export async function drawQueueAction(formData: FormData) {
  const user = await requireUser();
  const stallId = Number(formData.get("stallId"));
  if (!stallId || stallId <= 0) redirect("/stalls");

  const stall = await db.stall.findFirst({ where: { stallId, status: "active" } });
  if (!stall) redirect("/stalls");

  const already = await db.queue.findFirst({
    where: { userId: user.userId, stallId, status: { in: ["waiting", "called"] } },
  });
  if (already) redirect("/queue?msg=already");

  let success = false;
  for (let i = 0; i < 5 && !success; i++) {
    const agg = await db.queue.aggregate({ where: { stallId }, _max: { queueNumber: true } });
    const nextNumber = (agg._max.queueNumber ?? 0) + 1;
    try {
      await db.queue.create({
        data: { stallId, userId: user.userId, queueNumber: nextNumber, status: "waiting" },
      });
      success = true;
    } catch (e) {
      if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") continue;
      throw e;
    }
  }

  if (success) redirect("/queue?msg=taken");
  redirect(`/stalls/${stallId}?err=queue`);
}

export async function cancelQueueAction(formData: FormData) {
  const user = await requireUser();
  const queueId = Number(formData.get("queueId"));
  if (queueId > 0) {
    await db.queue.updateMany({
      where: { queueId, userId: user.userId, status: "waiting" },
      data: { status: "cancelled" },
    });
  }
  redirect("/queue?msg=cancelled");
}
