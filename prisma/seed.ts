// Seeds the database with the original PHP app's demo data (150 stalls,
// ~150 vendors, 5 users, 1 admin, 300+ products, sample queue ticket),
// converted from the legacy daqing_nightmarket.sql dump.
//
// The dump stored passwords in plaintext (fine for a local classroom XAMPP
// setup, not for anything reachable on the public internet) — this seed
// hashes them with bcrypt instead. The plaintext values documented in the
// README (e.g. user123 / vendor123 / admin123) still work as login
// credentials; only the stored representation changed.
import { readFileSync } from "node:fs";
import path from "node:path";
import { neonConfig } from "@neondatabase/serverless";
import { PrismaNeon } from "@prisma/adapter-neon";
import ws from "ws";
import { PrismaClient } from "../app/generated/prisma/client";
import { hashPassword } from "../lib/password";

neonConfig.webSocketConstructor = ws;
const adapter = new PrismaNeon({ connectionString: process.env.DATABASE_URL! });
const db = new PrismaClient({ adapter });

type Row = Record<string, string | null>;
type SeedData = {
  Admin: Row[];
  Announcement: Row[];
  User: Row[];
  Vendor: Row[];
  Stall: Row[];
  Product: Row[];
  Comment: Row[];
  Favorite: Row[];
  Queue: Row[];
};

const num = (v: string | null) => (v === null ? null : Number(v));

async function main() {
  const dataPath = path.join(__dirname, "seed-data.json");
  const data: SeedData = JSON.parse(readFileSync(dataPath, "utf8"));

  console.log("Seeding Admin...");
  await db.admin.createMany({
    data: await Promise.all(
      data.Admin.map(async (a) => ({
        adminId: num(a.adminId)!,
        adminName: a.adminName!,
        adminPassword: await hashPassword(a.adminPassword!),
      }))
    ),
  });

  console.log("Seeding User...");
  await db.user.createMany({
    data: await Promise.all(
      data.User.map(async (u) => ({
        userId: num(u.userId)!,
        userName: u.userName!,
        userEmail: u.userEmail!,
        userPassword: await hashPassword(u.userPassword!),
        userRole: u.userRole ?? "user",
      }))
    ),
  });

  console.log("Seeding Vendor...");
  await db.vendor.createMany({
    data: await Promise.all(
      data.Vendor.map(async (v) => ({
        vendorId: num(v.vendorId)!,
        vendorName: v.vendorName!,
        vendorPhone: v.vendorPhone,
        vendorStatus: v.vendorStatus ?? "pending",
        vendorEmail: v.vendorEmail,
        vendorPassword: v.vendorPassword ? await hashPassword(v.vendorPassword) : null,
      }))
    ),
  });

  console.log("Seeding Announcement...");
  await db.announcement.createMany({
    data: data.Announcement.map((a) => ({
      announceId: num(a.announceId)!,
      title: a.title!,
      content: a.content!,
      publishDate: new Date(a.publishDate!),
    })),
  });

  console.log("Seeding Stall...");
  await db.stall.createMany({
    data: data.Stall.map((s) => ({
      stallId: num(s.stallId)!,
      vendorId: num(s.vendorId)!,
      stallName: s.stallName!,
      category: s.category!,
      description: s.description,
      openTime: s.openTime,
      imageUrl: s.imageUrl,
      status: s.status ?? "active",
      mapZone: s.mapZone,
      mapPosition: num(s.mapPosition),
    })),
  });

  console.log("Seeding Product...");
  await db.product.createMany({
    data: data.Product.map((p) => ({
      productId: num(p.productId)!,
      stallId: num(p.stallId)!,
      productName: p.productName!,
      price: num(p.price)!,
      productDesc: p.productDesc,
      imageUrl: p.imageUrl,
    })),
  });

  console.log("Seeding Comment...");
  if (data.Comment.length) {
    await db.comment.createMany({
      data: data.Comment.map((c) => ({
        commentId: num(c.commentId)!,
        userId: num(c.userId)!,
        stallId: num(c.stallId)!,
        rating: num(c.rating)!,
        content: c.content,
        commentDate: new Date(c.commentDate!),
        reply: c.reply,
      })),
    });
  }

  console.log("Seeding Favorite...");
  if (data.Favorite.length) {
    await db.favorite.createMany({
      data: data.Favorite.map((f) => ({
        favoriteId: num(f.favoriteId)!,
        userId: num(f.userId)!,
        stallId: num(f.stallId)!,
      })),
    });
  }

  console.log("Seeding Queue...");
  if (data.Queue.length) {
    await db.queue.createMany({
      data: data.Queue.map((q) => ({
        queueId: num(q.queueId)!,
        stallId: num(q.stallId)!,
        userId: num(q.userId)!,
        queueNumber: num(q.queueNumber)!,
        status: q.status ?? "waiting",
        createdAt: new Date(q.createdAt!),
      })),
    });
  }

  // Rows above were inserted with explicit primary keys, so each table's
  // autoincrement sequence needs to be fast-forwarded past the highest id —
  // otherwise the next INSERT without an explicit id (e.g. a new user
  // registering) would collide with a seeded row.
  const sequences: [string, string][] = [
    ["Admin", "adminId"],
    ["User", "userId"],
    ["Vendor", "vendorId"],
    ["Announcement", "announceId"],
    ["Stall", "stallId"],
    ["Product", "productId"],
    ["Comment", "commentId"],
    ["Favorite", "favoriteId"],
    ["Queue", "queueId"],
  ];
  for (const [table, column] of sequences) {
    await db.$executeRawUnsafe(`
      SELECT setval(
        pg_get_serial_sequence('"${table}"', '${column}'),
        COALESCE((SELECT MAX("${column}") FROM "${table}"), 1)
      )
    `);
  }

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
