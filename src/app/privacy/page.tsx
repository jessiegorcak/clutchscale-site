import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy & SMS Messaging Consent",
  description:
    "Privacy Policy and Twilio A2P / Toll-Free SMS messaging consent disclosures for ClutchScale (1532516 B.C. LTD.).",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="font-mono text-xs uppercase tracking-widest text-heatOrangeLight">
        Legal · Effective December 29, 2026
      </div>
      <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-porcelainText sm:text-5xl">
        Privacy Policy
      </h1>
      <p className="mt-4 text-sm text-lilacMist">
        ClutchScale is a trade name of <strong className="text-porcelainText">1532516 B.C. LTD.</strong>, a British Columbia corporation located at Suite 200 – 100 Park Royal South, West Vancouver, BC V7T 1A2 (&ldquo;ClutchScale&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;). This Privacy Policy explains how we collect, use, store, and safeguard personal information when you visit our website or submit an inquiry.
      </p>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-lilacMist">
        <section>
          <h2 className="font-display text-xl font-bold text-porcelainText">1. Information We Collect</h2>
          <p className="mt-2">
            When you submit our project booking or contact form, we collect the details you provide: your full name, work email address, company name, optional phone number, selected service and budget tier, project description, and your optional SMS messaging consent choice. We also collect standard technical metadata (such as browser user-agent and referring URL) to secure and maintain our services.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-porcelainText">2. How We Use Information</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>To review your project scope, prepare technical proposals, and respond to your inquiry.</li>
            <li>To schedule and confirm discovery calls, onboarding milestones, and project updates.</li>
            <li>To maintain security, prevent spam or abuse, and comply with applicable Canadian (PIPEDA / BC PIPA) and U.S. privacy laws.</li>
          </ul>
        </section>

        <section
          id="sms-consent"
          className="scroll-mt-24 rounded-2xl border border-heatMagenta/35 bg-inkCard p-6"
        >
          <h2 className="font-display text-xl font-bold text-heatOrangeLight">
            3. SMS &amp; Messaging Consent (A2P 10DLC &amp; Toll-Free Compliance)
          </h2>
          <p className="mt-3 text-porcelainText/90">
            By checking the optional SMS Updates checkbox on our booking form and submitting your phone number, you expressly consent to receive conversational and transactional SMS text messages from <strong>ClutchScale (1532516 B.C. LTD.)</strong> regarding your project inquiry, discovery call confirmations, appointment reminders, and support updates.
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-lilacMist">
            <li><strong className="text-porcelainText">Voluntary Opt-In:</strong> SMS consent is completely optional and is never a condition of purchasing any service from ClutchScale.</li>
            <li><strong className="text-porcelainText">Message Frequency &amp; Rates:</strong> Message frequency varies based on your active project or inquiry. Message and data rates may apply depending on your mobile carrier plan.</li>
            <li><strong className="text-porcelainText">Opt-Out (STOP):</strong> You may opt out at any time by replying <strong>STOP</strong> to any SMS message. Upon receiving STOP, we will send a single confirmation message and cease further SMS communications unless you opt back in.</li>
            <li><strong className="text-porcelainText">Help (HELP):</strong> Reply <strong>HELP</strong> to any SMS message for assistance, or contact us via our website at <Link href="/#contact" className="text-heatOrangeLight underline">clutchscale.com/#contact</Link>.</li>
            <li><strong className="text-porcelainText">No Third-Party Sharing of SMS Consent:</strong> Mobile information, phone numbers, and SMS opt-in consent data will <strong>never</strong> be sold, rented, or shared with third parties or affiliates for marketing or promotional purposes.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-porcelainText">4. Data Storage &amp; Security</h2>
          <p className="mt-2">
            Inquiry records are stored in encrypted PostgreSQL databases hosted on secure North American cloud infrastructure with strict access controls. We retain inquiry data only as long as necessary to fulfill the purposes outlined in this policy or meet legal obligations.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-porcelainText">5. Your Privacy Rights &amp; Contact</h2>
          <p className="mt-2">
            You may request access to, correction of, or deletion of your personal information at any time by submitting a request through our{" "}
            <Link href="/#contact" className="text-heatOrangeLight underline">contact form</Link>{" "}
            or reviewing our corporate details on our{" "}
            <Link href="/company" className="text-heatOrangeLight underline">Company Verification page</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
