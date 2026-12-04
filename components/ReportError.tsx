"use client";
import { useState } from "react";

export function ReportError({ conceptId, questionId }: { conceptId: string; questionId?: string }) {
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  async function send() {
    if (!msg.trim()) return;
    setState("sending");
    try {
      const res = await fetch("/api/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ conceptId, questionId, message: msg.trim(), page: location.pathname + location.search }),
      });
      setState(res.ok ? "sent" : "failed");
    } catch {
      setState("failed");
    }
  }

  if (state === "sent") return <p className="report-done">Thanks, your teacher will check it.</p>;
  if (!open)
    return (
      <button className="link-btn" onClick={() => setOpen(true)}>
        Report an error
      </button>
    );
  return (
    <div className="report-box">
      <label htmlFor={`rep-${questionId ?? conceptId}`}>What looks wrong?</label>
      <textarea id={`rep-${questionId ?? conceptId}`} rows={3} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="For example: step 2 should be 0.05, not 0.5" />
      <div className="row">
        <button className="btn" onClick={send} disabled={state === "sending" || !msg.trim()}>
          {state === "sending" ? "Sending…" : "Send report"}
        </button>
        <button className="link-btn" onClick={() => setOpen(false)}>Cancel</button>
      </div>
      {state === "failed" && <p className="muted">Couldn't send right now. Please try again.</p>}
    </div>
  );
}
