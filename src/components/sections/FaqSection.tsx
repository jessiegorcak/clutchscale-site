"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "How fast can ClutchScale launch a flagship 3D site or full autonomous stack?",
    a: "Simple websites launch in 1–2 weeks. Flagship 3D websites ship in 2–3 weeks. Full-stack apps with AI voice agents and CRM pipelines launch in 4–6 weeks, with live weekly preview links from week one.",
  },
  {
    q: "Will a 3D website slow down mobile visitors or hurt SEO?",
    a: "Never. Every ClutchMotion 3D experience uses adaptive mobile performance tiers, instant poster frames, and reduced-motion fallbacks so your site loads sub-second and stays crisp on every phone and desktop.",
  },
  {
    q: "Do I own the source code, domain, and data?",
    a: "100%. Once final milestones clear, you own your repository, design assets, CRM snapshots, and customer database outright. Zero vendor lock-in.",
  },
  {
    q: "How do the AI voice agents handle real phone calls?",
    a: "ClutchVoice AI answers inbound calls and follows up with web leads in seconds with natural conversational pacing, qualifies budget and timeline, books straight onto your calendar, and drops full transcripts and recordings into your CRM.",
  },
  {
    q: "Can you build a simple small-business website without 3D?",
    a: "Yes. Our Simple Websites start at CAD $590 for a sharp one-page starter and go up to CAD $1,990 for a 5–10 page Business Plus site, with optional Handled For You monthly care from CAD $49/mo.",
  },
  {
    q: "Where is ClutchScale based and who do you work with?",
    a: "ClutchScale (1532516 B.C. LTD.) is headquartered in West Vancouver, BC, serving ambitious businesses across Canada and the United States.",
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
            className="rounded-2xl border border-[#E6DFEB] bg-white shadow-[0_6px_24px_rgba(18,11,24,0.04)] transition-colors hover:border-heatMagenta/40"
          >
            <button
              type="button"
              onClick={() => setOpenIdx(open ? null : idx)}
              aria-expanded={open}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
            >
              <span className="font-display text-base font-semibold text-inkText sm:text-lg">
                {item.q}
              </span>
              <ChevronDown
                className={
                  "h-5 w-5 shrink-0 text-heatMagentaDark transition-transform duration-200 " +
                  (open ? "rotate-180" : "")
                }
              />
            </button>
            {open && (
              <div className="border-t border-[#F0EAF4] px-5 pb-5 pt-3 text-sm leading-relaxed text-inkBody sm:px-6">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
