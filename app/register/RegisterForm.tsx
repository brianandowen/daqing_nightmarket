"use client";

import { useActionState } from "react";
import Link from "next/link";
import { registerUserAction, type RegisterState } from "@/lib/actions/auth";

export default function RegisterForm() {
  const [state, formAction, pending] = useActionState<RegisterState, FormData>(registerUserAction, {});

  return (
    <form action={formAction}>
      {state?.error && <div className="alert alert-error">{state.error}</div>}

      <div className="form-group">
        <label className="form-label">使用者名稱</label>
        <input type="text" name="userName" className="form-control" required maxLength={20} />
      </div>

      <div className="form-group">
        <label className="form-label">電子郵件</label>
        <input type="email" name="email" className="form-control" required />
      </div>

      <div className="form-group">
        <label className="form-label">密碼（至少 6 字元）</label>
        <input type="password" name="password" className="form-control" required minLength={6} />
      </div>

      <div className="form-group">
        <label className="form-label">確認密碼</label>
        <input type="password" name="password2" className="form-control" required minLength={6} />
      </div>

      <button type="submit" className="btn btn-block" disabled={pending}>
        {pending ? "註冊中..." : "註冊"}
      </button>

      <p className="text-center mt-2" style={{ fontSize: 14 }}>
        已有帳號？<Link href="/login">立刻登入</Link>
      </p>
    </form>
  );
}
