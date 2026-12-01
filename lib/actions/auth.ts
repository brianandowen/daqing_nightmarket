"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { hashPassword, verifyPassword } from "@/lib/password";
import { SESSION_COOKIE, SESSION_MAX_AGE_SECONDS, signSessionToken } from "@/lib/session";
import type { SessionRole } from "@/lib/session";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const len = (s: string) => Array.from(s).length; // mimics PHP mb_strlen

async function setSessionCookie(role: SessionRole, id: number) {
  const token = await signSessionToken(id);
  const store = await cookies();
  store.set(SESSION_COOKIE[role], token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

export type LoginState = { error?: string };

export async function loginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const role = String(formData.get("role") || "user");
  const account = String(formData.get("account") || "").trim();
  const password = String(formData.get("password") || "");

  if (!account || !password) return { error: "請輸入帳號與密碼" };

  if (role === "vendor") {
    const v = await db.vendor.findUnique({ where: { vendorEmail: account } });
    if (!v || !v.vendorPassword || !(await verifyPassword(password, v.vendorPassword))) {
      return { error: "電子郵件或密碼錯誤" };
    }
    if (v.vendorStatus !== "active") {
      return { error: "您的商家帳號尚未通過審核，請聯絡管理員。" };
    }
    await setSessionCookie("vendor", v.vendorId);
    redirect("/vendor/dashboard");
  } else if (role === "admin") {
    const a = await db.admin.findFirst({ where: { adminName: account } });
    if (!a || !(await verifyPassword(password, a.adminPassword))) {
      return { error: "帳號或密碼錯誤" };
    }
    await setSessionCookie("admin", a.adminId);
    redirect("/admin");
  } else {
    const u = await db.user.findUnique({ where: { userEmail: account } });
    if (!u || !(await verifyPassword(password, u.userPassword))) {
      return { error: "電子郵件或密碼錯誤" };
    }
    await setSessionCookie("user", u.userId);
    redirect("/");
  }
}

export type RegisterState = { error?: string };

export async function registerUserAction(_prev: RegisterState, formData: FormData): Promise<RegisterState> {
  const userName = String(formData.get("userName") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const pwd = String(formData.get("password") || "");
  const pwd2 = String(formData.get("password2") || "");

  if (!userName || !email || !pwd) return { error: "請填寫所有必填欄位" };
  if (len(userName) > 20) return { error: "使用者名稱不可超過 20 字" };
  if (!EMAIL_RE.test(email)) return { error: "電子郵件格式不正確" };
  if (len(pwd) < 6) return { error: "密碼至少需 6 個字元" };
  if (pwd !== pwd2) return { error: "兩次輸入的密碼不一致" };

  const existing = await db.user.findUnique({ where: { userEmail: email } });
  if (existing) return { error: "此電子郵件已被註冊" };

  const user = await db.user.create({
    data: { userName, userEmail: email, userPassword: await hashPassword(pwd), userRole: "user" },
  });
  await setSessionCookie("user", user.userId);
  redirect("/");
}

export type RegisterVendorState = { error?: string; success?: boolean };

export async function registerVendorAction(
  _prev: RegisterVendorState,
  formData: FormData
): Promise<RegisterVendorState> {
  const vendorName = String(formData.get("vendorName") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const pwd = String(formData.get("password") || "");
  const pwd2 = String(formData.get("password2") || "");

  if (!vendorName || !email || !pwd) return { error: "請填寫所有必填欄位" };
  if (len(vendorName) > 20) return { error: "商家名稱不可超過 20 字" };
  if (!EMAIL_RE.test(email)) return { error: "電子郵件格式不正確" };
  if (len(pwd) < 6) return { error: "密碼至少需 6 個字元" };
  if (pwd !== pwd2) return { error: "兩次輸入的密碼不一致" };

  const existing = await db.vendor.findUnique({ where: { vendorEmail: email } });
  if (existing) return { error: "此電子郵件已被使用" };

  await db.vendor.create({
    data: {
      vendorName,
      vendorEmail: email,
      vendorPhone: phone || null,
      vendorPassword: await hashPassword(pwd),
      vendorStatus: "pending",
    },
  });
  return { success: true };
}

export async function logoutUserAction() {
  const store = await cookies();
  store.delete(SESSION_COOKIE.user);
  redirect("/");
}

export async function logoutVendorAction() {
  const store = await cookies();
  store.delete(SESSION_COOKIE.vendor);
  redirect("/login?role=vendor");
}

export async function logoutAdminAction() {
  const store = await cookies();
  store.delete(SESSION_COOKIE.admin);
  redirect("/login?role=admin");
}
