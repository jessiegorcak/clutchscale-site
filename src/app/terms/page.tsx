import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service and SMS Messaging Terms for ClutchScale (1532516 B.C. LTD.).",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="font-mono text-xs uppercase tracking-widest text-heatOrangeLight">
        Legal · Effective December 29, 2026
      </div>
      <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-porcelainText sm:text-5xl">
        Terms of Service
      </h1>
      <p className="mt-4 text-sm text-lilacMist">
        These Terms of Service govern your use of the ClutchScale website operated by <strong className="text-porcelainText">1532516 B.C. LTD.</strong> (&ldquo;ClutchScale&rdquo;), Suite 200 – 100 Park Royal South, West Vancouver, BC V7T 1A2.
      </p>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-lilacMist">
        <section>
          <h2 className="font-display text-xl font-bold text-porcelainText">1. Scope of Services</h2>
          <p className="mt-2">
            ClutchScale provides custom 3D website design and development, full-stack web application engineering, AI workflow automation, AI voice agent systems, and HighLevel CRM implementations. Specific deliverables, timelines, fees, and intellectual property transfer terms for client projects are governed by a separate written Statement of Work (SOW) or Master Services Agreement (MSA).
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-porcelainText">2. Pricing &amp; Estimates</h2>
          <p className="mt-2">
            All package prices displayed on this website represent &ldquo;starting at&rdquo; estimates for standard project scopes. Final fixed or milestone pricing is confirmed in writing following a discovery review.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-porcelainText">3. SMS Messaging Terms</h2>
          <p className="mt-2">
            If you opt in to SMS communications from ClutchScale (1532516 B.C. LTD.), you agree to receive project updates, scheduling confirmations, and appointment reminders at the phone number you provide. Message frequency varies. Message and data rates may apply. Reply <strong>STOP</strong> at any time to cancel, or <strong>HELP</strong> for assistance. Carriers are not liable for delayed or undelivered messages. See our{" "}
            <Link href="/privacy#sms-consent" className="text-heatOrangeLight underline">
              Privacy Policy &amp; SMS Consent section
            </Link>{" "}
            for full disclosures.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-porcelainText">4. Intellectual Property</h2>
          <p className="mt-2">
            All trademarks, logos, 3D shaders, copy, and visual assets published on this website are the property of 1532516 B.C. LTD. unless otherwise noted. Client project IP ownership transfers upon full payment in accordance with the signed project agreement.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-porcelainText">5. Governing Law</h2>
          <p className="mt-2">
            These Terms are governed by the laws of the Province of British Columbia and the federal laws of Canada applicable therein, without regard to conflict-of-law principles.
          </p>
        </section>
      </div>
    </div>
  );
}
