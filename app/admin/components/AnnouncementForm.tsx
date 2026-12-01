"use client";

import { useActionState } from "react";
import { saveAnnouncementAction, type SaveState } from "@/lib/actions/admin";

type AnnouncementData = { announceId: number; title: string; content: string };

export default function AnnouncementForm({ editing }: { editing?: AnnouncementData }) {
  const [state, formAction, pending] = useActionState<SaveState, FormData>(saveAnnouncementAction, {});

  return (
    <form action={formAction} className="form-card" style={{ maxWidth: "none", margin: "0 0 24px 0" }}>
      <h2 className="section-title" style={{ marginTop: 0 }}>
        {editing ? "✏️ 編輯公告" : "➕ 新增公告"}
      </h2>
      {state?.error && <div className="alert alert-error">{state.error}</div>}
      <input type="hidden" name="editId" value={editing?.announceId ?? 0} />

      <div className="form-group">
        <label className="form-label">標題</label>
        <input
          type="text"
          name="title"
          className="form-control"
          required
          maxLength={50}
          defaultValue={editing?.title ?? ""}
          key={editing?.announceId ?? "new"}
        />
      </div>

      <div className="form-group">
        <label className="form-label">內容</label>
        <textarea
          name="content"
          className="form-control"
          rows={4}
          required
          maxLength={500}
          defaultValue={editing?.content ?? ""}
          key={`content-${editing?.announceId ?? "new"}`}
        />
      </div>

      <button type="submit" className="btn" disabled={pending}>
        {pending ? "儲存中..." : editing ? "更新" : "新增"}
      </button>
    </form>
  );
}
