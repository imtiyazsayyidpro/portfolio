import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { site } from "@/lib/site";

/**
 * Receives "Book your free call" requests from the enquiry form.
 *
 * Every request is appended to a JSON Lines file on the server (LEADS_FILE,
 * default data/leads.jsonl), so nothing is lost. When RESEND_API_KEY is set,
 * it's also emailed to LEADS_TO (default: the site's email).
 */

const LEADS_FILE = process.env.LEADS_FILE ?? path.join(process.cwd(), "data", "leads.jsonl");

// A few requests per address per 10 minutes is plenty for a real person.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  return hits.length > MAX_PER_WINDOW;
}

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "";

async function email(lead: Record<string, string>) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  const lines = [
    `Name: ${lead.name}`,
    `Phone: ${lead.phone}`,
    `Best time: ${lead.time || "Any time"}`,
    `About: ${lead.problem}`,
    `Team size: ${lead.team}`,
    `Page: ${lead.page}`,
    `Received: ${lead.receivedAt}`,
  ];
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.LEADS_FROM ?? "Website <onboarding@resend.dev>",
      to: [process.env.LEADS_TO ?? site.email],
      subject: `Free call request: ${lead.name} · ${lead.problem}`,
      text: lines.join("\n"),
    }),
  });
  return response.ok;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // Honeypot: a field real people never see. Bots fill it; pretend it worked.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return Response.json({ ok: false, error: "too_many" }, { status: 429 });

  const lead = {
    name: clean(body.name, 80),
    phone: clean(body.phone, 20),
    time: clean(body.time, 20),
    problem: clean(body.problem, 80),
    team: clean(body.team, 40),
    page: clean(body.page, 200),
    receivedAt: new Date().toISOString(),
  };

  const digits = lead.phone.replace(/\D/g, "");
  if (!lead.name || digits.length < 10 || digits.length > 15 || !lead.problem) {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  let saved = false;
  try {
    await mkdir(path.dirname(LEADS_FILE), { recursive: true });
    await appendFile(LEADS_FILE, JSON.stringify(lead) + "\n", "utf8");
    saved = true;
  } catch (error) {
    console.error("[enquiry] could not save", error);
  }

  let emailed = false;
  try {
    emailed = await email(lead);
  } catch (error) {
    console.error("[enquiry] could not email", error);
  }

  console.log(`[enquiry] ${lead.receivedAt} ${lead.problem} · saved=${saved} emailed=${emailed}`);
  if (!saved && !emailed) return Response.json({ ok: false, error: "server" }, { status: 500 });
  return Response.json({ ok: true });
}
