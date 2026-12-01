import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/session";
import type { User, Vendor, Admin } from "@/app/generated/prisma/client";

async function getIdFromCookie(role: "user" | "vendor" | "admin"): Promise<number | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE[role])?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export async function getCurrentUser(): Promise<User | null> {
  const id = await getIdFromCookie("user");
  if (!id) return null;
  return db.user.findUnique({ where: { userId: id } });
}

export async function requireUser(): Promise<User> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}

export async function getCurrentVendor(): Promise<Vendor | null> {
  const id = await getIdFromCookie("vendor");
  if (!id) return null;
  return db.vendor.findUnique({ where: { vendorId: id } });
}

/**
 * Gates vendor-only pages. Unlike the original PHP (which could unset the
 * session on the spot), a Server Component render can't mutate cookies, so a
 * pending/rejected vendor is simply redirected every time instead of having
 * its cookie cleared here. The /login page compensates by only
 * auto-redirecting already-logged-in vendors when their status is active
 * (see app/login/page.tsx), so this can never loop.
 */
export async function requireVendor(): Promise<Vendor> {
  const vendor = await getCurrentVendor();
  if (!vendor) redirect("/login?role=vendor");
  if (vendor.vendorStatus !== "active") {
    redirect("/login?role=vendor&err=pending");
  }
  return vendor;
}

export async function getCurrentAdmin(): Promise<Admin | null> {
  const id = await getIdFromCookie("admin");
  if (!id) return null;
  return db.admin.findUnique({ where: { adminId: id } });
}

export async function requireAdmin(): Promise<Admin> {
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/login?role=admin");
  return admin;
}
