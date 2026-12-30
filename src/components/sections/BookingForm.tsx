"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Loader2, ShieldCheck } from "lucide-react";

const SERVICES = [
  "Simple Website ($500 – $2,000)",
  "Website Care Plan (Handled For You)",
  "3D Flagship Website",
  "Web App & Backend",
  "AI Automation",
  "AI Voice Agents",
  "HighLevel CRM System",
  "Full Autonomous Stack",
];

const BUDGETS = [
  "CAD $500 – $2,000 (Simple Website)",
  "Monthly Care Plan ($49 – $199/mo)",
  "CAD $2,000 – $4,500",
  "CAD $4,500 – $7,500",
  "CAD $7,500 – $15,000",
  "CAD $15,000+",
];

export function BookingForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Full Autonomous Stack");
  const [budget, setBudget] = useState("CAD $4,500 – $7,500");
  const [message, setMessage] = useState("");
  const [smsConsent, setSmsConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{ id: string; createdAt: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          company,
          phone,
          service,
          budget,
          message,
          smsConsent,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Could not submit your inquiry. Please check your entries.");
        return;
      }
      setConfirmation({ id: data.id, createdAt: data.createdAt });
    } catch {
      setError("Network error while saving your inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmation) {
    return (
      <div
        data-testid="lead-confirmation"
        className="rounded-2xl border border-heatMagenta/45 bg-inkCard p-8 shadow-[0_0_60px_rgba(255,46,136,0.14)]"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-heatMagenta/15 text-heatOrangeLight">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-bold text-porcelainText">
          Project brief locked in.
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-lilacMist">
          Your inquiry is straight in our studio pipeline. We&apos;ll review your scope and reply within one business day with a concrete technical plan and fixed milestone quote.
        </p>
        <div className="mt-6 grid gap-3 rounded-xl border border-white/10 bg-ink p-4 font-mono text-xs sm:grid-cols-2">
          <div>
            <span className="text-plumMuted">REFERENCE ID</span>
            <div className="mt-1 text-heatOrangeLight" data-testid="lead-ref-id">{confirmation.id}</div>
          </div>
          <div>
            <span className="text-plumMuted">SCOPE SELECTED</span>
            <div className="mt-1 text-porcelainText">{service} ({budget})</div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setConfirmation(null);
            setFullName("");
            setEmail("");
            setCompany("");
            setPhone("");
            setMessage("");
            setSmsConsent(false);
          }}
          className="btn-chrome-dark mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
        >
          Submit another inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/[0.12] bg-inkCard/95 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block font-mono text-[11px] uppercase tracking-wider text-lilacMist">
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Alex Rivera"
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-ink px-3.5 py-2.5 text-sm text-porcelainText placeholder:text-plumMuted focus:border-heatMagenta focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="email" className="block font-mono text-[11px] uppercase tracking-wider text-lilacMist">
            Work Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@company.com"
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-ink px-3.5 py-2.5 text-sm text-porcelainText placeholder:text-plumMuted focus:border-heatMagenta focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="company" className="block font-mono text-[11px] uppercase tracking-wider text-lilacMist">
            Company / Brand
          </label>
          <input
            id="company"
            name="company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Northstar Logistics"
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-ink px-3.5 py-2.5 text-sm text-porcelainText placeholder:text-plumMuted focus:border-heatMagenta focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block font-mono text-[11px] uppercase tracking-wider text-lilacMist">
            Phone (Optional)
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 (604) 555-0192"
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-ink px-3.5 py-2.5 text-sm text-porcelainText placeholder:text-plumMuted focus:border-heatMagenta focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="service" className="block font-mono text-[11px] uppercase tracking-wider text-lilacMist">
            Primary Focus *
          </label>
          <select
            id="service"
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-ink px-3.5 py-2.5 text-sm text-porcelainText focus:border-heatMagenta focus:outline-none"
          >
            {SERVICES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="budget" className="block font-mono text-[11px] uppercase tracking-wider text-lilacMist">
            Estimated Investment *
          </label>
          <select
            id="budget"
            name="budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-ink px-3.5 py-2.5 text-sm text-porcelainText focus:border-heatMagenta focus:outline-none"
          >
            {BUDGETS.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="message" className="block font-mono text-[11px] uppercase tracking-wider text-lilacMist">
          Project Goals &amp; Timeline *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us what you want to launch, automate, or replace—and your target timeline."
          className="mt-1.5 w-full rounded-xl border border-white/15 bg-ink px-3.5 py-2.5 text-sm text-porcelainText placeholder:text-plumMuted focus:border-heatMagenta focus:outline-none"
        />
      </div>

      {/* Twilio A2P 10DLC / Toll-Free compliant optional SMS opt-in */}
      <div className="mt-4 rounded-xl border border-white/[0.08] bg-ink/85 p-3.5">
        <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-lilacMist">
          <input
            id="smsConsent"
            name="smsConsent"
            type="checkbox"
            checked={smsConsent}
            onChange={(e) => setSmsConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/20 bg-inkCard accent-[#FF2E88]"
          />
          <span>
            <strong className="text-porcelainText">Optional SMS Updates:</strong> I agree to receive SMS project updates, discovery call confirmations, and appointment reminders from ClutchScale (a trade name of 1532516 B.C. LTD.). Consent is not a condition of purchase. Message frequency varies. Message &amp; data rates may apply. Reply <strong>STOP</strong> to opt out or <strong>HELP</strong> for help. View our{" "}
            <Link href="/privacy#sms-consent" className="text-heatOrangeLight underline underline-offset-2">
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link href="/terms" className="text-heatOrangeLight underline underline-offset-2">
              Terms
            </Link>.
          </span>
        </label>
      </div>

      {error && (
        <div className="mt-4 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-xs text-red-200">
          {error}
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex items-center gap-2 text-xs text-plumMuted">
          <ShieldCheck className="h-4 w-4 text-heatVioletLight" />
          Direct to architecture team · Zero third-party resale
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="btn-clutch-heat inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Saving Brief...
            </>
          ) : (
            <>
              Lock In Discovery Call
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
