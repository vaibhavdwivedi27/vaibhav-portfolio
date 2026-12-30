"use client";
import { useState } from "react";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

function validate(d: Record<string, FormDataEntryValue>): Errors {
  const e: Errors = {};
  if (!String(d.name ?? "").trim()) e.name = "Please enter your name.";
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(d.email ?? ""))) e.email = "Please enter a valid email.";
  const m = String(d.message ?? "").trim();
  if (m.length < 10) e.message = "Message should be at least 10 characters.";
  else if (m.length > 3000) e.message = "Message is too long (3000 max).";
  return e;
}

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const body = Object.fromEntries(new FormData(form));
    const errs = validate(body);
    setErrors(errs);
    if (Object.keys(errs).length) {
      form.querySelector<HTMLElement>(`[name=${Object.keys(errs)[0]}]`)?.focus();
      return;
    }
    setState("sending");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const d = await r.json().catch(() => ({}));
      if (r.ok) { setState("ok"); form.reset(); } else { setState("err"); setMsg(d.error ?? "Something went wrong."); }
    } catch { setState("err"); setMsg("Network error. Please try again."); }
  }

  const f = "w-full bg-transparent border border-line rounded px-3 py-2 outline-none focus:border-accent transition-colors aria-[invalid=true]:border-red-600";
  const field = (id: keyof Errors, label: string, el: React.ReactNode) => (
    <div>
      <label htmlFor={id} className="text-sm text-muted">{label}</label>
      {el}
      {errors[id] && <p id={`${id}-err`} className="text-sm text-red-600 mt-1">{errors[id]}</p>}
    </div>
  );
  const a11y = (id: keyof Errors) => ({ id, name: id, className: f, "aria-invalid": !!errors[id], "aria-describedby": errors[id] ? `${id}-err` : undefined });

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      {field("name", "Name", <input {...a11y("name")} maxLength={100} autoComplete="name" />)}
      {field("email", "Email", <input {...a11y("email")} type="email" maxLength={200} autoComplete="email" />)}
      {field("message", "Message", <textarea {...a11y("message")} rows={5} maxLength={3000} />)}
      {/* honeypot: hidden from humans */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <button disabled={state === "sending"} className="border border-line rounded px-4 py-2 text-sm hover:border-accent hover:text-accent transition-colors disabled:opacity-50">{state === "sending" ? "Sending…" : "Send"}</button>
      <p role="status" className="text-sm">{state === "ok" && "Thanks, message sent."}{state === "err" && <span className="text-red-600">{msg}</span>}</p>
    </form>
  );
}
