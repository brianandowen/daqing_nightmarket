"use client";

import { useActionState } from "react";
import Link from "next/link";
import { loginAction, type LoginState } from "@/lib/actions/auth";

export default function LoginForm({ role, pendingError }: { role: string; pendingError: string }) {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(loginAction, {});
  const error = state?.error || pendingError;

  return (
    <form action={formAction}>
      {error && <div className="alert alert-error">{error}</div>}
      <input type="hidden" name="role" value={role} />

      <div className="form-group">
        <label className="form-label">{role === "admin" ? "管理員帳號" : "電子郵件"}</label>
        <input type={role === "admin" ? "text" : "email"} name="account" className="form-control" required />
      </div>

      <div className="form-group">
        <label className="form-label">密碼</label>
        <input type="password" name="password" className="form-control" required />
      </div>

      <button type="submit" className="btn btn-block" disabled={pending}>
        {pending ? "登入中..." : "登入"}
      </button>

      {role === "user" && (
        <>
          <p className="text-center mt-2" style={{ fontSize: 14 }}>
            還沒有帳號？<Link href="/register">立刻註冊</Link>
          </p>
          <p className="text-center" style={{ fontSize: 13, color: "#999" }}>
            測試帳號：user@test.com / user123
          </p>
        </>
      )}
      {role === "vendor" && (
        <>
          <p className="text-center mt-2" style={{ fontSize: 14 }}>
            還沒有商家帳號？<Link href="/vendor/register">申請商家帳號</Link>
          </p>
          <p className="text-center" style={{ fontSize: 13, color: "#999" }}>
            測試帳號：vendor1@test.com / vendor123
          </p>
        </>
      )}
      {role === "admin" && (
        <p className="text-center" style={{ fontSize: 13, color: "#999" }}>
          預設帳號：admin / admin123
        </p>
      )}
    </form>
  );
}
