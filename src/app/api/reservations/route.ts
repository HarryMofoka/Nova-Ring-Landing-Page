import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const VALID_FINISHES = new Set(["Brushed Titanium", "Stealth Black", "Champagne Gold"]);
const VALID_SIZES = new Set(["Sizing Kit", "6", "7", "8", "9", "10", "11", "12", "13"]);

const rateMap = new Map<string, number[]>();
const seenEmails = new Set<string>();

function checkRate(ip: string): boolean {
  const now = Date.now();
  const windowMs = 60_000;
  const recent = (rateMap.get(ip) || []).filter((ts) => now - ts < windowMs);
  if (recent.length >= 6) {
    rateMap.set(ip, recent);
    return false;
  }
  recent.push(now);
  rateMap.set(ip, recent);
  return true;
}

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "local";

  if (!checkRate(ip)) {
    return NextResponse.json(
      { error: "Too many reservation attempts. Please wait a minute." },
      { status: 429, headers: { "Retry-After": "60" } },
    );
  }

  try {
    const body = (await req.json()) as Record<string, unknown>;
    if (typeof body.company === "string" && body.company.trim().length > 0) {
      return NextResponse.json({ ok: true, id: `res_${Date.now()}` }, { status: 200 });
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const finish = typeof body.finish === "string" ? body.finish.trim() : "Brushed Titanium";
    const ringSize = typeof body.ringSize === "string" ? body.ringSize.trim() : "Sizing Kit";

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (!VALID_FINISHES.has(finish)) {
      return NextResponse.json({ error: "Please select a valid titanium finish." }, { status: 400 });
    }
    if (!VALID_SIZES.has(ringSize)) {
      return NextResponse.json({ error: "Please select a valid ring size or Sizing Kit." }, { status: 400 });
    }

    const alreadyReserved = seenEmails.has(email);
    seenEmails.add(email);

    const reservation = {
      id: `NOVA-${Date.now().toString(36).toUpperCase()}`,
      name,
      email,
      finish,
      ringSize,
      duplicate: alreadyReserved,
      createdAt: new Date().toISOString(),
    };

    const webhookUrl = process.env.RESERVATION_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reservation),
        signal: AbortSignal.timeout(8000),
      }).catch(() => undefined);
    }

    return NextResponse.json({ ok: true, reservation }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to process reservation." }, { status: 500 });
  }
}
