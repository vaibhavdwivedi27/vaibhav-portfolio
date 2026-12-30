import { site } from "@/content/site";

// Needs env: RESEND_API_KEY, CONTACT_TO (or site.email), CONTACT_FROM. Keys stay server-side.
// ponytail: in-memory rate limit resets per instance; use a KV store if spam appears.
const hits = new Map<string, number[]>();

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") ?? "anon";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  if (recent.length >= 3) return Response.json({ error: "Too many requests. Try later." }, { status: 429 });
  hits.set(ip, [...recent, now]);

  const b = await req.json().catch(() => null);
  if (!b || b.website) return Response.json({ ok: true }); // honeypot: pretend success
  const { name, email, message } = b as Record<string, string>;
  if (!name?.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email ?? "") || (message?.trim().length ?? 0) < 10 || message.length > 3000)
    return Response.json({ error: "Please check your inputs." }, { status: 400 });

  const key = process.env.RESEND_API_KEY, to = process.env.CONTACT_TO ?? site.email, from = process.env.CONTACT_FROM;
  if (!key || !to || !from) return Response.json({ error: "Form not configured. Please email directly." }, { status: 503 });

  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, reply_to: email, subject: `Site message from ${name.slice(0, 100)}`, text: message }),
  });
  return r.ok ? Response.json({ ok: true }) : Response.json({ error: "Could not send. Try email instead." }, { status: 502 });
}
