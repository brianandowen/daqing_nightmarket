"use client";

import { useActionState } from "react";
import { saveProductAction, type SaveState } from "@/lib/actions/vendor";

type ProductData = {
  productId: number;
  stallId: number;
  productName: string;
  price: number;
  productDesc: string | null;
  imageUrl: string | null;
};

export default function ProductForm({
  product,
  myStalls,
  defaultStallId,
}: {
  product?: ProductData;
  myStalls: { stallId: number; stallName: string }[];
  defaultStallId?: number;
}) {
  const [state, formAction, pending] = useActionState<SaveState, FormData>(saveProductAction, {});

  return (
    <form action={formAction} className="form-card" style={{ maxWidth: 560 }}>
      {state?.error && <div className="alert alert-error">{state.error}</div>}
      <input type="hidden" name="productId" value={product?.productId ?? 0} />

      <div className="form-group">
        <label className="form-label">所屬攤位</label>
        <select
          name="stallId"
          className="form-control"
          required
          defaultValue={product?.stallId ?? defaultStallId ?? myStalls[0]?.stallId}
        >
          {myStalls.map((s) => (
            <option key={s.stallId} value={s.stallId}>
              {s.stallName}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">商品名稱</label>
        <input
          type="text"
          name="productName"
          className="form-control"
          required
          maxLength={30}
          defaultValue={product?.productName ?? ""}
        />
      </div>

      <div className="form-group">
        <label className="form-label">價格</label>
        <input
          type="number"
          name="price"
          className="form-control"
          required
          min={0}
          defaultValue={product?.price ?? 0}
        />
      </div>

      <div className="form-group">
        <label className="form-label">商品描述</label>
        <textarea
          name="productDesc"
          className="form-control"
          rows={2}
          maxLength={100}
          defaultValue={product?.productDesc ?? ""}
        />
      </div>

      <div className="form-group">
        <label className="form-label">商品圖片 URL</label>
        <input
          type="text"
          name="imageUrl"
          className="form-control"
          maxLength={500}
          defaultValue={product?.imageUrl ?? ""}
        />
      </div>

      <button type="submit" className="btn" disabled={pending}>
        {pending ? "儲存中..." : "儲存"}
      </button>
    </form>
  );
}
