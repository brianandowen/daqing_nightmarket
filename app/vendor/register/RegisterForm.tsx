"use client";

import { useActionState } from "react";
import Link from "next/link";
import { registerVendorAction, type RegisterVendorState } from "@/lib/actions/auth";

export default function RegisterForm() {
  const [state, formAction, pending] = useActionState<RegisterVendorState, FormData>(registerVendorAction, {});

  if (state?.success) {
    return (
      <div className="alert alert-success">
        申請成功！請等待管理員審核通過後即可登入。
        <p className="mt-2">
          <Link href="/login?role=vendor">前往商家登入 →</Link>
        </p>
      </div>
    );
  }

  return (
    <form action={formAction}>
      {state?.error && <div className="alert alert-error">{state.error}</div>}

      <div className="form-group">
        <label className="form-label">商家名稱</label>
        <input type="text" name="vendorName" className="form-control" required maxLength={20} />
      </div>

      <div className="form-group">
        <label className="form-label">電子郵件</label>
        <input type="email" name="email" className="form-control" required />
      </div>

      <div className="form-group">
        <label className="form-label">聯絡電話</label>
        <input type="text" name="phone" className="form-control" maxLength={50} />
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
        {pending ? "申請中..." : "申請"}
      </button>

      <p className="text-center mt-2" style={{ fontSize: 14 }}>
        已有商家帳號？<Link href="/login?role=vendor">立刻登入</Link>
      </p>
    </form>
  );
}
