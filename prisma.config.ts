import { config as loadEnv } from "dotenv";
import { defineConfig } from "prisma/config";

// Mirrors Next.js's env-loading convention: local secrets (incl. the
// user's own Neon DATABASE_URL) live in .env.local and are never committed.
loadEnv({ path: ".env.local" });
loadEnv(); // fall back to .env for anything not set in .env.local

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  // Used by `prisma migrate` / `prisma db seed` only — not by the running
  // app (see lib/db.ts, which connects via the Neon driver adapter using
  // DATABASE_URL directly). Prefer Neon's unpooled connection string here
  // (DIRECT_URL) since schema migrations don't play well with pgbouncer's
  // transaction pooling mode; falls back to DATABASE_URL if you only set one.
  datasource: {
    url: process.env["DIRECT_URL"] ?? process.env["DATABASE_URL"],
  },
});
