import type { Metadata } from "next";
import Link from "next/link";
import { Building2, CheckCircle2, Globe, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Company Verification — 1532516 B.C. LTD.",
  description:
    "Official legal entity and corporate verification details for ClutchScale, a trade name of 1532516 B.C. LTD. (British Columbia, Canada).",
};

const DETAILS = [
  ["Legal Entity Name", "1532516 B.C. LTD."],
  ["Trade Name / DBA", "ClutchScale"],
  ["Entity Type", "Private Limited Corporation (British Columbia Business Corporations Act)"],
  ["Jurisdiction of Incorporation", "Province of British Columbia, Canada"],
  ["BC Incorporation Number", "BC1532516"],
  ["Date of Incorporation", "March 22, 2025"],
  ["D-U-N-S® Number", "243381047"],
  ["Director & Principal Officer", "Jessie Gorcak"],
  ["Principal Place of Business", "Suite 200 – 100 Park Royal South, West Vancouver, BC V7T 1A2 (Metro Vancouver)"],
  ["Primary Domains", "clutchscale.com · clutchscale.ca"],
  ["Core Business Activities", "Custom 3D Web Engineering, Full-Stack Web & Mobile Applications, AI Workflow Automation, AI Voice Systems, and CRM Implementation"],
];

export default function CompanyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="inline-flex items-center gap-2 rounded-full border border-limeSignal/30 bg-limeSignal/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-limeSignal">
        <Building2 className="h-3.5 w-3.5" />
        Official Corporate Verification
      </div>

      <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-chalk sm:text-5xl">
        1532516 B.C. LTD.{" "}
        <span className="font-serif font-normal italic text-limeSignal">(ClutchScale)</span>
      </h1>

      <p className="mt-4 text-base leading-relaxed text-mist">
        This page provides authoritative legal entity information for carrier, platform, and partner verification—including Apple Developer Organization Enrollment, Dun &amp; Bradstreet (D&amp;B), and Twilio A2P 10DLC / Toll-Free Messaging verification.
      </p>

      <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-[#0B1012]">
        <div className="border-b border-white/10 bg-[#0E1518] px-6 py-4 font-mono text-xs uppercase tracking-wider text-limeSignal">
          Registered Corporate Profile
        </div>
        <dl className="divide-y divide-white/[0.06]">
          {DETAILS.map(([label, value]) => (
            <div key={label} className="grid gap-1 px-6 py-4 sm:grid-cols-3 sm:gap-4">
              <dt className="font-mono text-xs text-mist">{label}</dt>
              <dd className="text-sm font-medium text-chalk sm:col-span-2">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-[#0B1012] p-5">
          <div className="flex items-center gap-2 font-mono text-xs text-tealKinetic">
            <ShieldCheck className="h-4 w-4" />
            COMPLIANCE &amp; MESSAGING
          </div>
          <p className="mt-2 text-sm leading-relaxed text-mist">
            All SMS and voice communications initiated by 1532516 B.C. LTD. / ClutchScale operate on explicit opt-in consent with instant STOP opt-out handling.
          </p>
          <div className="mt-3 flex gap-4 font-mono text-xs">
            <Link href="/privacy#sms-consent" className="text-limeSignal underline underline-offset-2">
              Privacy &amp; SMS Policy
            </Link>
            <Link href="/terms" className="text-limeSignal underline underline-offset-2">
              Terms of Service
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0B1012] p-5">
          <div className="flex items-center gap-2 font-mono text-xs text-limeSignal">
            <Globe className="h-4 w-4" />
            DIRECT VERIFICATION CONTACT
          </div>
          <p className="mt-2 text-sm leading-relaxed text-mist">
            For legal, compliance, Apple Developer, or carrier verification inquiries, contact Director Jessie Gorcak via our verified intake form.
          </p>
          <div className="mt-3">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-limeSignal underline underline-offset-2"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Submit Verification Inquiry
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
