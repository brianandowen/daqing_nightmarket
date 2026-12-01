"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cancelQueueAction } from "@/lib/actions/queue";

type Ticket = {
  queueId: number;
  stallId: number;
  stallName: string;
  myNumber: number;
  nowCalling: number;
  ahead: number;
  status: "waiting" | "called";
};

export default function QueueList() {
  const [tickets, setTickets] = useState<Ticket[] | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchStatus() {
      try {
        const res = await fetch("/api/queue-status");
        const data = await res.json();
        if (!cancelled) setTickets(data.tickets ?? []);
      } catch (e) {
        console.error("更新失敗", e);
      }
    }

    fetchStatus();
    const id = setInterval(fetchStatus, 6000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  if (tickets === null) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">⏳</div>
        <p>載入中...</p>
      </div>
    );
  }

  if (tickets.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">🍜</div>
        <p>你目前沒有正在進行的排隊</p>
        <Link href="/stalls" className="btn mt-2">
          去逛逛攤位 →
        </Link>
      </div>
    );
  }

  return (
    <div className="card-grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))" }}>
      {tickets.map((t) => {
        const isCalled = t.status === "called";
        return (
          <div
            className="card"
            key={t.queueId}
            style={{ padding: 20, ...(isCalled ? { border: "2px solid #00b894", background: "#eafaf5" } : {}) }}
          >
            <div className="card-title" style={{ fontSize: 20 }}>
              {t.stallName}
            </div>
            <div style={{ textAlign: "center", margin: "16px 0" }}>
              <div style={{ fontSize: 13, color: "#999" }}>你的號碼</div>
              <div style={{ fontSize: 48, fontWeight: "bold", color: "#d63031", lineHeight: 1 }}>{t.myNumber}</div>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "12px 0",
                borderTop: "1px dashed #ddd",
                borderBottom: "1px dashed #ddd",
              }}
            >
              <div style={{ textAlign: "center", flex: 1 }}>
                <div style={{ fontSize: 12, color: "#999" }}>目前叫到</div>
                <div style={{ fontSize: 24, fontWeight: "bold" }}>{t.nowCalling}</div>
              </div>
              <div style={{ textAlign: "center", flex: 1, borderLeft: "1px solid #eee" }}>
                <div style={{ fontSize: 12, color: "#999" }}>狀態</div>
                <div style={{ fontSize: 14, marginTop: 6 }}>
                  {isCalled ? (
                    <span style={{ color: "#00b894", fontWeight: "bold" }}>🔔 輪到你了！請前往取餐</span>
                  ) : (
                    <span style={{ color: "#636e72" }}>
                      前面還有{" "}
                      <strong style={{ color: "#d63031", fontSize: 20 }}>{t.ahead}</strong> 組
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div style={{ marginTop: 14, textAlign: "center" }}>
              {!isCalled && (
                <form
                  action={cancelQueueAction}
                  onSubmit={(e) => {
                    if (!confirm("確定要取消這個排隊嗎？")) e.preventDefault();
                  }}
                >
                  <input type="hidden" name="queueId" value={t.queueId} />
                  <button type="submit" className="btn btn-sm btn-secondary">
                    取消排隊
                  </button>
                </form>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
