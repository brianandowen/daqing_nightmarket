"use client";

import { useActionState } from "react";
import { saveStallAction, type SaveState } from "@/lib/actions/vendor";
import { CATEGORIES } from "@/lib/constants";

type StallData = {
  stallId: number;
  stallName: string;
  category: string;
  description: string | null;
  openTime: string | null;
  imageUrl: string | null;
  status: string;
};

export default function StallForm({ stall }: { stall?: StallData }) {
  const [state, formAction, pending] = useActionState<SaveState, FormData>(saveStallAction, {});

  return (
    <form action={formAction} className="form-card" style={{ maxWidth: 560 }}>
      {state?.error && <div className="alert alert-error">{state.error}</div>}
      <input type="hidden" name="stallId" value={stall?.stallId ?? 0} />

      <div className="form-group">
        <label className="form-label">攤位名稱</label>
        <input
          type="text"
          name="stallName"
          className="form-control"
          required
          maxLength={30}
          defaultValue={stall?.stallName ?? ""}
        />
      </div>

      <div className="form-group">
        <label className="form-label">類別</label>
        <select name="category" className="form-control" required defaultValue={stall?.category ?? CATEGORIES[0]}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">描述</label>
        <textarea
          name="description"
          className="form-control"
          rows={3}
          maxLength={200}
          defaultValue={stall?.description ?? ""}
        />
      </div>

      <div className="form-group">
        <label className="form-label">營業時間</label>
        <input
          type="text"
          name="openTime"
          className="form-control"
          maxLength={20}
          placeholder="例如：17:00-23:00"
          defaultValue={stall?.openTime ?? ""}
        />
      </div>

      <div className="form-group">
        <label className="form-label">攤位圖片 URL</label>
        <input
          type="text"
          name="imageUrl"
          className="form-control"
          maxLength={255}
          defaultValue={stall?.imageUrl ?? ""}
        />
      </div>

      <div className="form-group">
        <label className="form-label">狀態</label>
        <select name="status" className="form-control" defaultValue={stall?.status ?? "active"}>
          <option value="active">上架中</option>
          <option value="inactive">下架</option>
        </select>
      </div>

      <button type="submit" className="btn" disabled={pending}>
        {pending ? "儲存中..." : "儲存"}
      </button>
    </form>
  );
}
