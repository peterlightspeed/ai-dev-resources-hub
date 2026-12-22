"use client";
import { useState, type FormEvent } from "react";
import { CircleCheck } from "lucide-react";
export function Newsletter() {
  const [state, set] = useState<"idle"|"busy"|"done"|"error">("idle");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); set("busy");
    try {
      const r = await fetch("/api/subscribe", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))) });
      set(r.ok ? "done" : "error");
    } catch { set("error"); }
  }
  if (state === "done") return <p role="status" className="pop flex gap-2"><CircleCheck /> You’re subscribed.</p>;
  return (
    <form onSubmit={submit} className="flex flex-wrap gap-3">
      <input className="field" name="name" aria-label="Name" placeholder="Name" required maxLength={80} />
      <input className="field" name="email" type="email" aria-label="Email" placeholder="Email" required maxLength={120} />
      <button className="btn" disabled={state === "busy"}>{state === "busy" ? "Subscribing" : "Subscribe"}</button>
      {state === "error" && <p role="alert" className="w-full">Signup didn’t go through. Please try again later.</p>}
    </form>
  );
}
