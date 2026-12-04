import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";

const hits = new Map<string, { n: number; t: number }>();

function rateLimited(ip: string) {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.t > 10 * 60_000) {
    hits.set(ip, { n: 1, t: now });
    return false;
  }
  h.n += 1;
  return h.n > 5;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return NextResponse.json({ ok: false, error: "Too many requests. Please try again in a few minutes." }, { status: 429 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false, error: "Please check the highlighted fields." }, { status: 422 });
  const d = parsed.data;

  // Bots: filled honeypot or submitted too fast. Pretend success, send nothing.
  if (d.website || Date.now() - d.startedAt < 3000) return NextResponse.json({ ok: true });

  const rows: [string, string][] = [
    ["Name", d.fullName],
    ["Business", d.businessName],
    ["Phone", d.phone],
    ["Email", d.email],
    ["Industry", d.industry],
    ["Services", d.services.join(", ")],
    ["Monthly budget", d.budget],
    ["Goals", d.goals],
  ];
  const html = `<h2>New enquiry from truvizon.com</h2><table cellpadding="6">${rows.map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`).join("")}</table>`;

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Truvizon Website <onboarding@resend.dev>";

  if (!key || !to) {
    console.warn("[contact] RESEND_API_KEY / CONTACT_TO_EMAIL not set — enquiry logged only:", Object.fromEntries(rows));
    return NextResponse.json({ ok: true });
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: to.split(",").map((s) => s.trim()), reply_to: d.email, subject: `New enquiry: ${d.businessName} (${d.budget})`, html }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[contact] email failed", e);
    return NextResponse.json({ ok: false, error: "We couldn't send your message right now. Please try again or reach us on WhatsApp." }, { status: 502 });
  }
}
