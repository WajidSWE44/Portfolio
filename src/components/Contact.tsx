"use client";
import { useState } from "react";
export default function ContactForm() {
  const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const form = e.currentTarget; setBusy(true); setMsg("");
    try {
      const r = await fetch("/api/contact", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      const d = await r.json(); setMsg(d.message); if (r.ok) form.reset();
    } catch { setMsg("Could not reach the server. Please email me directly."); }
    setBusy(false);
  }
  return (<form onSubmit={send} className="card space-y-4">
    {["name","email","subject"].map((f) => <label key={f} className="block capitalize">{f}<input name={f} type={f === "email" ? "email" : "text"} required maxLength={120} className="field mt-1" /></label>)}
    <label className="block">Message<textarea name="message" required minLength={10} maxLength={3000} rows={5} className="field mt-1" /></label>
    <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
    <button disabled={busy} className="btn primary">{busy ? "Sending…" : "Send message"}</button>
    <p role="status">{msg}</p></form>);
}
