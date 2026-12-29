"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "How fast can ClutchScale take a flagship 3D site or AI system live?",
    a: "Flagship 3D landing sites ship in 2 to 3 weeks. Full autonomous builds—combining a 3D frontend, custom web app backend, AI voice agents, and HighLevel CRM pipelines—typically go live in 4 to 6 weeks with weekly staged previews.",
  },
  {
    q: "Will a 3D WebGL website slow down mobile visitors or hurt SEO?",
    a: "No. Every ClutchScale build uses adaptive performance tiers, clamped shader particle counts, lazy WebGL hydration, and instant atmospheric CSS/SVG fallbacks for reduced-motion or low-power devices—keeping mobile performance and Core Web Vitals fast.",
  },
  {
    q: "Do we own our code, domains, HighLevel snapshots, and data?",
    a: "100%. You retain full ownership of your GitHub repository, custom domains, PostgreSQL or Convex database, HighLevel sub-account configuration, and Twilio phone numbers upon final milestone payment.",
  },
  {
    q: "How do the AI Voice Agents integrate with HighLevel CRM and our calendar?",
    a: "Our voice agents connect directly via Twilio and sub-300ms realtime voice models to answer inbound calls 24/7 or call new web leads within seconds. Every transcript, qualification score, and booked appointment syncs straight into your HighLevel CRM pipeline.",
  },
  {
    q: "Do you work with companies across both Canada and the United States?",
    a: "Yes. ClutchScale operates from Suite 200 – 100 Park Royal South, West Vancouver, BC V7T 1A2 (Metro Vancouver) under 1532516 B.C. LTD. and serves high-growth service, logistics, SaaS, and commercial brands across all of North America.",
  },
  {
    q: "Do you build simple websites, or only 3D flagship sites?",
    a: "Both. Our simple website builds run from CAD $500 to $2,000 depending on scope: a one-page site from CAD $590, a 3–5 page small business site from CAD $1,190, and a 5–10 page site with online booking, forms and basic SEO from CAD $1,990. Every price is confirmed in writing before we start.",
  },
  {
    q: "I'm not comfortable with computers. Can you look after my website for me?",
    a: "Yes. Our Handled For You care plans start at CAD $49/mo and cover hosting, updates, backups and security. Handled Plus (CAD $99/mo) adds content edits, domain and email help, and phone support, and Handled Concierge (CAD $199/mo) adds more edit time, priority phone support and a plain-language monthly report. You run your business, we handle the tech.",
  },
  {
    q: "What happens after launch?",
    a: "Every build includes a 30-day hypercare window, full documentation, and clean deployment pipelines. Teams that want continuous 3D campaigns, AI workflow tuning, and conversion optimization can add our optional Scale Retainer.",
  },
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {FAQS.map((item, idx) => {
        const open = openIdx === idx;
        return (
          <div
            key={item.q}
            className="rounded-2xl border border-white/[0.08] bg-[#0B1012]/90 transition-colors hover:border-white/15"
          >
            <button
              type="button"
              onClick={() => setOpenIdx(open ? null : idx)}
              aria-expanded={open}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
            >
              <span className="font-display text-base font-semibold text-chalk sm:text-lg">
                {item.q}
              </span>
              <ChevronDown
                className={
                  "h-5 w-5 shrink-0 text-limeSignal transition-transform duration-200 " +
                  (open ? "rotate-180" : "")
                }
              />
            </button>
            {open && (
              <div className="border-t border-white/[0.06] px-5 pb-5 pt-3 text-sm leading-relaxed text-mist sm:px-6">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
