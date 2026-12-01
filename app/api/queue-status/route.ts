import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "not_logged_in" });
  }

  const tickets = await db.queue.findMany({
    where: { userId: user.userId, status: { in: ["waiting", "called"] } },
    include: { stall: { select: { stallName: true } } },
    orderBy: { createdAt: "asc" },
  });

  const result = await Promise.all(
    tickets.map(async (t) => {
      const nowCallingAgg = await db.queue.aggregate({
        where: { stallId: t.stallId, status: "called" },
        _max: { queueNumber: true },
      });
      const ahead = await db.queue.count({
        where: { stallId: t.stallId, status: "waiting", queueNumber: { lt: t.queueNumber } },
      });
      return {
        queueId: t.queueId,
        stallId: t.stallId,
        stallName: t.stall.stallName,
        myNumber: t.queueNumber,
        nowCalling: nowCallingAgg._max.queueNumber ?? 0,
        ahead,
        status: t.status,
      };
    })
  );

  return NextResponse.json({ tickets: result });
}
