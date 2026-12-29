import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { ensureLeadsTable } from "@/lib/db";

export const dynamic = "force-dynamic";

const ALLOWED_SERVICES = new Set([
  "Simple Website ($500 – $2,000)",
  "Website Care Plan (Handled For You)",
  "3D Flagship Website",
  "Web App & Backend",
  "AI Automation",
  "AI Voice Agents",
  "HighLevel CRM System",
  "Full Autonomous Stack",
]);

const ALLOWED_BUDGETS = new Set([
  "CAD $500 – $2,000 (Simple Website)",
  "Monthly Care Plan ($49 – $199/mo)",
  "CAD $2,000 – $4,500",
  "CAD $4,500 – $7,500",
  "CAD $7,500 – $12,500",
  "CAD $12,500 – $25,000",
  "CAD $25,000+",
  // Legacy values kept so cached pages can still submit
  "$4,500 – $7,500",
  "$7,500 – $12,500",
  "$12,500 – $25,000",
  "$25,000+",
]);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const fullName = String(body.fullName ?? "").trim();
    const email = String(body.email ?? "").trim().toLowerCase();
    const company = String(body.company ?? "").trim().slice(0, 140);
    const phone = String(body.phone ?? "").trim().slice(0, 40);
    const service = String(body.service ?? "").trim();
    const budget = String(body.budget ?? "").trim();
    const message = String(body.message ?? "").trim().slice(0, 4000);
    const smsConsent = Boolean(body.smsConsent);
    const smsConsentText = smsConsent
      ? "I agree to receive SMS project updates and appointment reminders from ClutchScale (1532516 B.C. LTD.). Message frequency varies. Msg & data rates may apply. Reply STOP to opt out, HELP for help."
      : null;

    if (fullName.length < 2 || fullName.length > 120) {
      return NextResponse.json({ ok: false, error: "Please enter your full name." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ ok: false, error: "Please enter a valid work email address." }, { status: 400 });
    }
    if (!ALLOWED_SERVICES.has(service)) {
      return NextResponse.json({ ok: false, error: "Please select a service focus." }, { status: 400 });
    }
    if (!ALLOWED_BUDGETS.has(budget)) {
      return NextResponse.json({ ok: false, error: "Please select an estimated budget tier." }, { status: 400 });
    }
    if (message.length < 10) {
      return NextResponse.json({ ok: false, error: "Tell us a bit more about your project (at least 10 characters)." }, { status: 400 });
    }

    const id = "CS-" + crypto.randomBytes(4).toString("hex").toUpperCase();
    const sourceUrl = req.headers.get("referer") ?? "";
    const userAgent = (req.headers.get("user-agent") ?? "").slice(0, 240);

    const pool = await ensureLeadsTable();
    if (!pool) {
      return NextResponse.json(
        { ok: false, error: "Database is not configured on this environment." },
        { status: 503 }
      );
    }

    const result = await pool.query(
      `INSERT INTO leads (id, full_name, email, company, phone, service, budget, message, sms_consent, sms_consent_text, source_url, user_agent)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
       RETURNING id, created_at`,
      [id, fullName, email, company || null, phone || null, service, budget, message, smsConsent, smsConsentText, sourceUrl, userAgent]
    );

    const row = result.rows[0];
    return NextResponse.json(
      {
        ok: true,
        id: row.id,
        createdAt: row.created_at,
        stored: "postgres",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[api/leads] POST error:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to save your inquiry right now. Please try again." },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const pool = await ensureLeadsTable();
    if (!pool) {
      return NextResponse.json({ ok: false, count: 0, stored: "unconfigured" }, { status: 200 });
    }
    const res = await pool.query("SELECT COUNT(*)::int AS count FROM leads");
    return NextResponse.json({ ok: true, count: res.rows[0]?.count ?? 0, stored: "postgres" });
  } catch (err) {
    console.error("[api/leads] GET error:", err);
    return NextResponse.json({ ok: false, error: "Database query failed" }, { status: 500 });
  }
}
