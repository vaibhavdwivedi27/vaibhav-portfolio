import { site } from "@/content/site";

// Needs env: RESEND_API_KEY, CONTACT_TO (or site.email), CONTACT_FROM. Keys stay server-side.
// ponytail: in-memory rate limit resets per instance; use a KV store if spam appears.
const hits = new Map<string, number[]>();

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anon";
  const now = Date.now();
  if (hits.size > 500) {
    for (const [k, ts] of hits) {
      if (ts.every((t) => now - t >= 60_000)) hits.delete(k);
    }
  }
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  if (recent.length >= 3) return Response.json({ error: "Too many requests. Try later." }, { status: 429 });
  hits.set(ip, [...recent, now]);

  const raw = await req.json().catch(() => null);
  if (!raw || typeof raw !== "object" || Array.isArray(raw))
    return Response.json({ error: "Invalid request." }, { status: 400 });

  const b = raw as Record<string, unknown>;
  if (typeof b.website === "string" && b.website.trim()) return Response.json({ ok: true }); // honeypot: pretend success

  const name = typeof b.name === "string" ? b.name : "";
  const email = typeof b.email === "string" ? b.email : "";
  const message = typeof b.message === "string" ? b.message : "";
  if (!name.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || message.trim().length < 10 || message.length > 3000)
    return Response.json({ error: "Please check your inputs." }, { status: 400 });

  const key = process.env.RESEND_API_KEY, to = process.env.CONTACT_TO || site.email, from = process.env.CONTACT_FROM;
  if (!key || !to || !from) return Response.json({ error: "Form not configured. Please email directly." }, { status: 503 });

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to, reply_to: email, subject: `Site message from ${name.slice(0, 100)}`, text: message }),
      signal: AbortSignal.timeout(8000),
    });
    return r.ok ? Response.json({ ok: true }) : Response.json({ error: "Could not send. Try email instead." }, { status: 502 });
  } catch {
    return Response.json({ error: "Could not send. Try email instead." }, { status: 502 });
  }
}
