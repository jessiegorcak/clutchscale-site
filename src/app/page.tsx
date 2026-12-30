import Link from "next/link";
import dynamic from "next/dynamic";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Box,
  Check,
  Cpu,
  Database,
  Globe,
  Layers,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Workflow,
  Zap,
} from "lucide-react";
import { HeroWarpSection } from "@/components/3d/HeroWarpSection";
import { LiveWorkflowPanel } from "@/components/sections/LiveWorkflowPanel";

const PortfolioGallery = dynamic(
  () => import("@/components/sections/PortfolioGallery").then((m) => m.PortfolioGallery),
  { ssr: true }
);
const FaqSection = dynamic(
  () => import("@/components/sections/FaqSection").then((m) => m.FaqSection),
  { ssr: true }
);
const BookingForm = dynamic(
  () => import("@/components/sections/BookingForm").then((m) => m.BookingForm),
  { ssr: true }
);

const SERVICES = [
  {
    icon: Box,
    tag: "01 / CLUTCHMOTION 3D",
    title: "3D Flagship Websites",
    desc: "Cinema-grade interactive 3D landing pages and brand flagships engineered to stop the scroll and convert cold traffic—with adaptive mobile tiers and instant load speed.",
    bullets: [
      "Proprietary ClutchMotion 3D & scroll choreography",
      "Adaptive mobile & reduced-motion support",
      "Conversion-first copy & editorial UX",
    ],
  },
  {
    icon: Database,
    tag: "02 / CLUTCHCORE APPS",
    title: "Web Apps & Backends",
    desc: "Production web applications, client portals, real-time dashboards, billing, and custom API integrations built to scale without bottlenecks.",
    bullets: [
      "Custom full-stack portals & ops dashboards",
      "Secure auth, payments & real-time data",
      "Zero-downtime releases & live telemetry",
    ],
  },
  {
    icon: Workflow,
    tag: "03 / CLUTCHFLOW OPS",
    title: "AI Automation",
    desc: "Autonomous workflows that eliminate manual bottlenecks across lead intake, quoting, onboarding, billing, and reporting so your team stays locked on closing.",
    bullets: [
      "Event-driven AI agent pipelines",
      "Instant lead enrichment & smart routing",
      "Full audit trails & automatic retries",
    ],
  },
  {
    icon: PhoneCall,
    tag: "04 / CLUTCHVOICE AI",
    title: "AI Voice Agents",
    desc: "24/7 natural-voice inbound and outbound AI agents that pick up in under 2 seconds, qualify prospects, handle objections, and book straight onto your calendar.",
    bullets: [
      "Sub-300ms conversational pacing",
      "Missed-call recovery & speed-to-lead",
      "Full call recordings & CRM transcripts",
    ],
  },
  {
    icon: Layers,
    tag: "05 / CLUTCHCRM REVENUE",
    title: "HighLevel CRM Systems",
    desc: "End-to-end CRM architecture—custom pipelines, compliant SMS/email follow-up, reputation engines, and multi-channel attribution wired straight to your site.",
    bullets: [
      "Custom pipelines & automated nurture",
      "Compliant SMS + email follow-up",
      "Live ROI & attribution dashboards",
    ],
  },
];

const STEPS = [
  {
    num: "01",
    title: "Direction & Blueprint",
    desc: "We pinpoint your revenue bottlenecks, lock in a signature visual direction, and map the complete technical blueprint before a single build sprint starts.",
  },
  {
    num: "02",
    title: "3D & Full-Stack Build",
    desc: "We ship your flagship 3D site, custom backend, and interactive flows with live preview links every week so you see momentum in real time.",
  },
  {
    num: "03",
    title: "Voice, AI & CRM Wiring",
    desc: "We connect ClutchVoice AI, ClutchFlow automations, and your CRM pipelines so every visitor and phone call converts with zero drop-off.",
  },
  {
    num: "04",
    title: "Launch & Scale",
    desc: "We run real-device QA, speed tuning, and live stress tests—then hand over 100% ownership with 30-day hypercare and optional ongoing scale support.",
  },
];

const PACKAGES = [
  {
    name: "Flagship 3D Web",
    price: "CAD $3,000",
    usd: "USD $2,090",
    cadence: "2–3 week delivery",
    desc: "For companies ready to replace a forgettable template with a category-defining 3D flagship website.",
    featured: false,
    features: [
      "Custom interactive ClutchMotion 3D hero & motion system",
      "Conversion-engineered copy, layout & mobile optimization",
      "Lead capture database + SEO, sitemap & brand assets",
      "Reduced-motion support & 95+ speed tuning",
      "30-day post-launch hypercare",
    ],
  },
  {
    name: "Growth Engine",
    price: "CAD $5,500",
    usd: "USD $3,840",
    cadence: "3–4 week delivery",
    desc: "Our most popular build: flagship 3D web paired with HighLevel CRM and autonomous lead-to-calendar workflows.",
    featured: true,
    features: [
      "Everything in Flagship 3D Web",
      "Full HighLevel CRM pipeline, attribution & nurture setup",
      "Autonomous AI lead routing & instant follow-up workflows",
      "Compliant SMS/email sequences & missed-call text-back",
      "Live KPI dashboard + team handoff training",
    ],
  },
  {
    name: "Full Autonomous Stack",
    price: "CAD $12,000",
    usd: "USD $8,370",
    cadence: "4–6 week delivery",
    desc: "Enterprise-grade 3D flagship, custom web app/portal backend, 24/7 AI voice agents, and HighLevel CRM.",
    featured: false,
    features: [
      "Everything in Growth Engine",
      "Custom full-stack web app, client portal, or ops dashboard",
      "24/7 ClutchVoice AI Agent (inbound + speed-to-lead)",
      "Multi-agent backend automation & custom API integrations",
      "Priority SLA, full repo ownership & architecture handover",
    ],
  },
];

const ADDONS = [
  {
    group: "Websites & Apps",
    items: [
      { name: "3D Brand Flagship", price: "CAD $4,500", usd: "USD $3,140", detail: "Multi-page, scroll-choreographed 3D site with CMS and custom motion." },
      { name: "Web App & Backend", price: "CAD $7,500", usd: "USD $5,230", detail: "Full-stack ClutchCore app, auth, client portal or ops dashboard, billing, APIs." },
    ],
  },
  {
    group: "AI Receptionist",
    items: [
      { name: "Answer", price: "CAD $249/mo", usd: "USD $170/mo", detail: "Setup CAD $590 · 300 min/mo · 24/7 answering, FAQs, summaries." },
      { name: "Book + Speed-to-Lead", price: "CAD $449/mo", usd: "USD $310/mo", detail: "Setup CAD $990 · 750 min/mo · booking, CRM sync, 60-second lead callback." },
      { name: "Front Desk Pro", price: "CAD $790/mo", usd: "USD $550/mo", detail: "Setup CAD $1,490 · 1,500 min/mo · outbound follow-up, multi-location, bilingual." },
    ],
  },
  {
    group: "AI Automation",
    items: [
      { name: "Automation Core", price: "CAD $1,490", usd: "USD $1,040", detail: "+ CAD $349/mo · 1–2 workflows, monitoring and tuning. Includes 2,000 AI runs/mo; extra runs billed at cost + 30%." },
      { name: "Automation Advanced", price: "CAD $2,990", usd: "USD $2,090", detail: "+ CAD $749/mo · up to 5 workflows, multi-agent backend, integrations. Includes 10,000 AI runs/mo; extra runs billed at cost + 30%." },
    ],
  },
  {
    group: "HighLevel CRM",
    items: [
      { name: "CRM Setup", price: "CAD $1,290", usd: "USD $900", detail: "Pipelines, calendars, workflows, attribution, A2P support, training." },
      { name: "CRM Management", price: "CAD $297/mo", usd: "USD $210/mo", detail: "On your own HighLevel account. Hosted on ours: CAD $649/mo." },
    ],
  },
];

const PLANS = [
  { name: "Care", price: "CAD $199/mo", usd: "USD $139/mo", detail: "Hosting, backups, security, updates, monitoring, 1 hr of edits." },
  { name: "Growth", price: "CAD $549/mo", usd: "USD $380/mo", detail: "Care + new pages, conversion tests, automation tuning, monthly report." },
  { name: "Scale Retainer", price: "CAD $990/mo", usd: "USD $690/mo", detail: "Growth + AI voice tuning, HighLevel campaigns, priority SLA." },
];

const BUNDLES = [
  { name: "Launch Bundle", price: "CAD $2,990", usd: "USD $2,090", detail: "Flagship 3D Web + Receptionist Answer setup, then CAD $249/mo. Save CAD $600." },
  { name: "Growth Bundle", price: "CAD $4,490", usd: "USD $3,130", detail: "Growth Engine + Receptionist Book setup, then CAD $449/mo. Save CAD $2,000." },
  { name: "Autonomous Bundle", price: "CAD $11,990", usd: "USD $8,360", detail: "Full Autonomous Stack + 3 months of Scale Retainer. Save CAD $2,980." },
  { name: "Simple Site + Care Bundle", price: "CAD $1,190", usd: "USD $830", detail: "3–5 page Small Business Site + Handled Plus care, with your first 3 months of care included (CAD $297 value). Then CAD $99/mo." },
];

const SIMPLE_SITES = [
  {
    name: "One-Page Starter",
    price: "CAD $590",
    usd: "USD $410",
    scope: "1 page",
    cadence: "About 1 week",
    desc: "A clean, professional one-page website so customers can find you, call you and trust you.",
    features: [
      "Custom-designed single page, mobile friendly",
      "Click-to-call, contact form & Google Map",
      "Your logo, photos and wording set up for you",
      "Connected to your domain",
    ],
  },
  {
    name: "Small Business Site",
    price: "CAD $1,190",
    usd: "USD $830",
    scope: "3–5 pages",
    cadence: "1–2 weeks",
    desc: "A proper small business website with room for your services, your story and your reviews.",
    features: [
      "3–5 pages: Home, Services, About, Contact and more",
      "Contact and quote request forms",
      "Google-friendly setup & fast loading",
      "Social links, map and business hours",
    ],
  },
  {
    name: "Business Plus",
    price: "CAD $1,990",
    usd: "USD $1,390",
    scope: "5–10 pages",
    cadence: "2–3 weeks",
    desc: "Our most complete simple site, with online booking and the basics to help you show up on Google.",
    features: [
      "5–10 pages, including a page for each main service",
      "Online booking, contact & quote forms",
      "Basic SEO: page titles, local keywords, Google Business Profile link",
      "Visitor stats set up so you can see who's visiting",
    ],
  },
];

const HANDLED_PLANS = [
  {
    name: "Handled Essentials",
    price: "CAD $49/mo",
    usd: "USD $34/mo",
    desc: "We keep your website online, safe and up to date.",
    featured: false,
    features: [
      "Fast, secure hosting with SSL certificate",
      "Automatic updates & daily backups",
      "Security monitoring & uptime checks",
      "Email support when something looks wrong",
    ],
  },
  {
    name: "Handled Plus",
    price: "CAD $99/mo",
    usd: "USD $69/mo",
    desc: "Everything in Essentials, plus we make your changes for you.",
    featured: true,
    features: [
      "Everything in Handled Essentials",
      "Up to 30 minutes of content edits each month (text, photos, prices, hours)",
      "Help with your domain name and business email",
      "Phone support from a real person",
    ],
  },
  {
    name: "Handled Concierge",
    price: "CAD $199/mo",
    usd: "USD $139/mo",
    desc: "Your own web team on call, with a simple monthly report.",
    featured: false,
    features: [
      "Everything in Handled Plus",
      "Up to 2 hours of edits and small improvements each month",
      "Priority phone support",
      "Plain-language monthly report on visitors and site health",
    ],
  },
];

export default function HomePage() {
  return (
    <div className="relative">
      {/* HERO SECTION — DEEP PLUM-INK + MOLTEN HEAT-SHIMMER PORTAL */}
      <HeroWarpSection>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy */}
          <div className="min-w-0 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-inkCard/80 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-porcelainText backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-heatOrange shadow-[0_0_10px_#FF5A1F]" />
              ClutchScale Studio · North America
            </div>

            <h1 className="mt-6 font-display text-[2.65rem] font-bold leading-[1.01] tracking-[-0.03em] text-porcelainText sm:text-6xl lg:text-[4.6rem]">
              We come in{" "}
              <span className="text-chrome font-serif font-normal italic">clutch.</span>
            </h1>

            <p className="mt-4 font-display text-lg font-semibold tracking-tight text-porcelainText/95 sm:text-xl">
              Sites that stop the scroll. AI that closes the deal. We get it all done.
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-lilacMist sm:text-[1.05rem]">
              Cinema-grade 3D flagship websites, custom apps, 24/7 AI voice agents, and automated revenue pipelines—built under one roof so your brand shows up like a category leader and never lets a lead slip.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="#contact"
                className="btn-clutch-heat inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide"
              >
                Start Your Build
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#work"
                className="btn-chrome-dark inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
              >
                See Live Work
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] text-plumMuted">
              <span className="text-lilacMist">ClutchMotion 3D</span>
              <span>·</span>
              <span className="text-lilacMist">ClutchCore Apps</span>
              <span>·</span>
              <span className="text-lilacMist">ClutchVoice AI</span>
              <span>·</span>
              <span className="text-lilacMist">ClutchCRM</span>
            </div>
          </div>

          {/* Right Live Workflow-Node Panel */}
          <div className="min-w-0 lg:col-span-6">
            <LiveWorkflowPanel />
          </div>
        </div>
      </HeroWarpSection>

      {/* METRICS / AUTHORITY STRIP — DEEP INK */}
      <section className="border-b border-white/[0.08] bg-inkBand">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-9 sm:px-6 md:grid-cols-4 lg:px-8">
          {[
            { val: "< 300ms", label: "ClutchVoice AI Response Target" },
            { val: "60 FPS", label: "Adaptive ClutchMotion 3D" },
            { val: "24 / 7", label: "Autonomous Lead & CRM Sync" },
            { val: "100%", label: "Client Code & Data Ownership" },
          ].map((m) => (
            <div key={m.label} className="relative pl-4">
              <span
                aria-hidden="true"
                className="bg-clutch-heat absolute inset-y-0 left-0 w-[2px] rounded-full"
              />
              <div className="text-chrome font-display text-2xl font-bold sm:text-3xl">{m.val}</div>
              <div className="mt-1 font-mono text-[11px] text-lilacMist">{m.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 01 / SERVICES SECTION — CLEAN WARM WHITE (PORCELAIN) */}
      <section id="services" className="scroll-mt-20 bg-porcelain py-20 text-inkText sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-heatMagentaDark">
              01 / Capabilities
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-inkText sm:text-5xl">
              Built to outshine{" "}
              <span className="text-clutch-heat-light font-serif font-normal italic">billion-dollar brands.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-inkBody">
              Every discipline under one roof—so your 3D flagship, custom app, AI voice agent, and revenue CRM hit as one unstoppable system.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((svc, idx) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.title}
                  className={
                    "group relative flex flex-col justify-between rounded-2xl border border-[#E6DFEB] bg-white p-6 shadow-[0_10px_34px_rgba(18,11,24,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-heatMagenta/45 hover:shadow-[0_22px_54px_rgba(255,46,136,0.10)] " +
                    (idx === 0 ? "lg:col-span-2" : "")
                  }
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-heatOrangeDark">
                        {svc.tag}
                      </span>
                      <div className="bg-clutch-heat inline-flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-[0_6px_18px_rgba(255,46,136,0.28)]">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-inkText sm:text-2xl">
                      {svc.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-inkBody">{svc.desc}</p>
                  </div>

                  <ul className="mt-6 space-y-2 border-t border-[#EFE9F3] pt-4">
                    {svc.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2 text-xs font-medium text-inkText">
                        <Check className="h-3.5 w-3.5 shrink-0 text-heatMagentaDark" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 02 / HOW IT WORKS SECTION — DEEP PLUM-INK */}
      <section
        id="how-it-works"
        className="scroll-mt-20 border-y border-white/[0.08] bg-[#0D0814] py-20 text-porcelainText sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-heatOrangeLight">
                02 / How It Works
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-porcelainText sm:text-5xl">
                You bring the vision. We{" "}
                <span className="text-chrome font-serif font-normal italic">get it all done.</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-lilacMist">
                Most agencies hand you a pretty static site and disappear. ClutchScale builds the entire revenue engine—from first 3D scroll to instant AI voice qualification to a booked deal on your calendar.
              </p>

              <div className="mt-8 rounded-2xl border border-heatMagenta/30 bg-inkCard p-5 shadow-[0_14px_40px_rgba(255,46,136,0.10)]">
                <div className="flex items-center gap-2 font-mono text-xs text-heatOrangeLight">
                  <Zap className="h-4 w-4" />
                  ZERO-DROP PIPELINE GUARANTEE
                </div>
                <p className="mt-2 text-sm text-lilacMist">
                  Every lead submission, inbound call, and SMS reply is logged to your database and CRM with live latency monitoring and automatic fallback routing.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {STEPS.map((step) => (
                <div
                  key={step.num}
                  className="rounded-2xl border border-white/[0.10] bg-inkCard p-6 transition hover:border-heatMagenta/45"
                >
                  <div className="font-mono text-xs font-semibold text-heatMagentaLight">STEP {step.num}</div>
                  <h3 className="mt-3 font-display text-lg font-bold text-porcelainText">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-lilacMist">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03 / WORK / PORTFOLIO SECTION — CLEAN WARM WHITE (PORCELAIN) */}
      <section id="work" className="scroll-mt-20 bg-porcelain py-20 text-inkText sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-heatMagentaDark">
                03 / Featured Work
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-inkText sm:text-5xl">
                Proof in{" "}
                <span className="text-clutch-heat-light font-serif font-normal italic">production.</span>
              </h2>
            </div>
            <Link
              href="#contact"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-heatMagentaDark hover:underline"
            >
              Request a private walkthrough <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <PortfolioGallery />
        </div>
      </section>

      {/* 04 / PACKAGES SECTION — SOFT CHROME PEARL WITH DRAMATIC INK FEATURED CARDS */}
      <section
        id="packages"
        className="scroll-mt-20 border-y border-[#E6DFEB] bg-pearl py-20 text-inkText sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-heatMagentaDark">
              04 / Packages
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-inkText sm:text-5xl">
              Clear tiers,{" "}
              <span className="text-clutch-heat-light font-serif font-normal italic">zero agency fluff.</span>
            </h2>
            <p className="mt-4 text-base text-inkBody">
              Every project is scoped cleanly with milestone pricing, 100% source-code ownership, and zero bloat.
            </p>
          </div>

          {/* Simple websites */}
          <div id="simple-websites" className="mt-12 scroll-mt-24 rounded-3xl border border-[#E2D9EA] bg-white p-6 shadow-[0_16px_50px_rgba(18,11,24,0.05)] sm:p-8 lg:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <div className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-heatOrangeDark">
                  Simple Websites · CAD $500 – $2,000
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-inkText sm:text-4xl">
                  Need a simple website?{" "}
                  <span className="text-clutch-heat-light font-serif font-normal italic">We&apos;ve got you.</span>
                </h3>
                <p className="mt-4 text-base leading-relaxed text-inkBody">
                  Not every business needs 3D. If you just want a clean, professional website that brings in calls, our simple builds run from CAD $500 to $2,000 depending on how many pages and features you need. Fixed prices, no surprises.
                </p>
              </div>
              <Link
                href="#contact"
                className="btn-clutch-heat inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              >
                Get a Simple Site Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {SIMPLE_SITES.map((t) => (
                <div key={t.name} className="flex flex-col justify-between rounded-2xl border border-[#E6DFEB] bg-porcelain p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="font-display text-lg font-bold text-inkText">{t.name}</h4>
                      <span className="rounded-full border border-heatMagentaDark/25 bg-heatMagenta/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-heatMagentaDark">
                        {t.scope}
                      </span>
                    </div>
                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="font-mono text-xs text-inkSubtle">From</span>
                      <span className="font-display text-3xl font-bold text-inkText">{t.price}</span>
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-inkSubtle">≈ {t.usd} · {t.cadence}</div>
                    <p className="mt-3 text-sm leading-relaxed text-inkBody">{t.desc}</p>
                    <ul className="mt-5 space-y-2.5 border-t border-[#E6DFEB] pt-4">
                      {t.features.map((ft) => (
                        <li key={ft} className="flex items-start gap-2.5 text-sm text-inkText">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-heatMagentaDark" />
                          <span>{ft}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link href="#contact" className="btn-chrome-light mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold">
                    Start My Simple Site
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm text-inkBody">
              Pair any simple site with a <a href="#handled-for-you" className="font-semibold text-heatMagentaDark underline underline-offset-2">Handled For You care plan</a> from CAD $49/mo, and we&apos;ll look after everything behind the scenes.
            </p>
          </div>

          {/* Premium 3D & full-stack tiers */}
          <div className="mt-16 max-w-2xl">
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-heatOrangeDark">
              Premium 3D &amp; Full-Stack Builds
            </div>
            <h3 className="mt-3 font-display text-2xl font-bold text-inkText sm:text-3xl">
              Flagship builds, <span className="text-clutch-heat-light font-serif font-normal italic">now more accessible.</span>
            </h3>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.name}
                className={
                  "relative flex flex-col justify-between rounded-2xl border p-7 transition " +
                  (pkg.featured
                    ? "border-heatMagenta/60 bg-ink text-porcelainText shadow-[0_24px_70px_rgba(255,46,136,0.22)]"
                    : "border-[#E6DFEB] bg-white text-inkText shadow-[0_10px_30px_rgba(18,11,24,0.04)]")
                }
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className={"font-display text-xl font-bold " + (pkg.featured ? "text-porcelainText" : "text-inkText")}>
                      {pkg.name}
                    </h3>
                    {pkg.featured && (
                      <span className="bg-clutch-heat rounded-full px-3 py-0.5 font-mono text-[10px] font-semibold uppercase text-white">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <div className="mt-5 flex items-baseline gap-2">
                    <span className={"font-mono text-xs " + (pkg.featured ? "text-lilacMist" : "text-inkSubtle")}>Starting at</span>
                    <span className={"font-display text-4xl font-bold " + (pkg.featured ? "text-chrome" : "text-inkText")}>
                      {pkg.price}
                    </span>
                  </div>
                  <div className={"mt-1 font-mono text-[11px] " + (pkg.featured ? "text-lilacMist" : "text-inkSubtle")}>
                    ≈ {pkg.usd}
                  </div>
                  <div className={"mt-1 font-mono text-[11px] font-semibold " + (pkg.featured ? "text-heatOrangeLight" : "text-heatMagentaDark")}>
                    {pkg.cadence}
                  </div>
                  <p className={"mt-4 text-sm leading-relaxed " + (pkg.featured ? "text-lilacMist" : "text-inkBody")}>
                    {pkg.desc}
                  </p>

                  <ul className={"mt-6 space-y-2.5 border-t pt-5 " + (pkg.featured ? "border-white/10" : "border-[#EFE9F3]")}>
                    {pkg.features.map((f) => (
                      <li key={f} className={"flex items-start gap-2.5 text-sm " + (pkg.featured ? "text-porcelainText/95" : "text-inkText")}>
                        <Check className={"mt-0.5 h-4 w-4 shrink-0 " + (pkg.featured ? "text-heatOrangeLight" : "text-heatMagentaDark")} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="#contact"
                  className={
                    "mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition " +
                    (pkg.featured ? "btn-clutch-heat" : "btn-chrome-light")
                  }
                >
                  Scope This Build
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>

          <p className="mt-6 text-center font-mono text-[11px] text-inkSubtle">
            Prices in Canadian dollars (CAD) with approximate US dollar (USD) equivalents. Final scope confirmed in writing before kickoff.
          </p>

          {/* Additional offers */}
          <div className="mt-16">
            <h3 className="font-display text-2xl font-bold text-inkText sm:text-3xl">
              AI, automation &amp; CRM, <span className="text-clutch-heat-light font-serif font-normal italic">priced to compete.</span>
            </h3>
            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {ADDONS.map((col) => (
                <div key={col.group} className="rounded-2xl border border-[#E6DFEB] bg-white p-6 shadow-[0_8px_28px_rgba(18,11,24,0.04)]">
                  <div className="font-mono text-xs font-semibold uppercase tracking-widest text-heatMagentaDark">{col.group}</div>
                  <ul className="mt-5 space-y-5">
                    {col.items.map((it) => (
                      <li key={it.name} className="border-t border-[#EFE9F3] pt-4 first:border-t-0 first:pt-0">
                        <div className="text-sm font-semibold text-inkText">{it.name}</div>
                        <div className="mt-1 flex flex-wrap items-baseline gap-2">
                          <span className="font-display text-xl font-bold text-inkText">{it.price}</span>
                          <span className="font-mono text-[11px] text-inkSubtle">≈ {it.usd}</span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-inkBody">{it.detail}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Handled for you care plans */}
          <div id="handled-for-you" className="mt-16 scroll-mt-24">
            <div className="max-w-2xl">
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-heatOrangeDark">
                Handled For You · From CAD $49/mo
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold text-inkText sm:text-3xl">
                You run your business,{" "}
                <span className="text-clutch-heat-light font-serif font-normal italic">we handle the tech.</span>
              </h3>
              <p className="mt-4 text-base leading-relaxed text-inkBody">
                Not comfortable with computers? You don&apos;t have to be. We take care of your hosting, updates, backups, security, email and domain, and we make changes for you whenever you need them. Just call or email us, and it&apos;s done. Month to month, cancel anytime, and no jargon.
              </p>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {HANDLED_PLANS.map((pl) => (
                <div
                  key={pl.name}
                  className={
                    "flex flex-col justify-between rounded-2xl border p-6 " +
                    (pl.featured
                      ? "border-heatMagenta/60 bg-ink text-porcelainText shadow-[0_22px_60px_rgba(255,46,136,0.18)]"
                      : "border-[#E6DFEB] bg-white text-inkText shadow-[0_8px_28px_rgba(18,11,24,0.04)]")
                  }
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className={"inline-flex h-10 w-10 items-center justify-center rounded-xl " + (pl.featured ? "bg-heatMagenta/20 text-heatOrangeLight" : "bg-pearl text-heatMagentaDark")}>
                          <ShieldCheck className="h-5 w-5" />
                        </div>
                        <div className={"font-display text-base font-bold " + (pl.featured ? "text-porcelainText" : "text-inkText")}>
                          {pl.name}
                        </div>
                      </div>
                      {pl.featured && (
                        <span className="bg-clutch-heat rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-white">Popular</span>
                      )}
                    </div>
                    <div className="mt-4 flex flex-wrap items-baseline gap-2">
                      <span className={"font-display text-3xl font-bold " + (pl.featured ? "text-chrome" : "text-inkText")}>{pl.price}</span>
                      <span className={"font-mono text-[11px] " + (pl.featured ? "text-lilacMist" : "text-inkSubtle")}>≈ {pl.usd}</span>
                    </div>
                    <p className={"mt-2 text-sm leading-relaxed " + (pl.featured ? "text-lilacMist" : "text-inkBody")}>{pl.desc}</p>
                    <ul className={"mt-5 space-y-2.5 border-t pt-4 " + (pl.featured ? "border-white/10" : "border-[#EFE9F3]")}>
                      {pl.features.map((ft) => (
                        <li key={ft} className={"flex items-start gap-2.5 text-sm " + (pl.featured ? "text-porcelainText/95" : "text-inkText")}>
                          <Check className={"mt-0.5 h-4 w-4 shrink-0 " + (pl.featured ? "text-heatOrangeLight" : "text-heatMagentaDark")} />
                          <span>{ft}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link href="#contact" className={"mt-6 font-mono text-xs font-semibold hover:underline " + (pl.featured ? "text-heatOrangeLight" : "text-heatMagentaDark")}>
                    Let us handle it →
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Monthly plans */}
          <div className="mt-12">
            <h3 className="font-display text-2xl font-bold text-inkText sm:text-3xl">
              Growth care &amp; <span className="text-clutch-heat-light font-serif font-normal italic">scale plans.</span>
            </h3>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {PLANS.map((pl) => (
                <div key={pl.name} className="rounded-2xl border border-[#E6DFEB] bg-white p-6 shadow-[0_8px_28px_rgba(18,11,24,0.04)]">
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-pearl text-heatMagentaDark">
                      <Bot className="h-5 w-5" />
                    </div>
                    <div className="font-display text-base font-bold text-inkText">{pl.name}</div>
                  </div>
                  <div className="mt-4 flex flex-wrap items-baseline gap-2">
                    <span className="font-display text-2xl font-bold text-inkText">{pl.price}</span>
                    <span className="font-mono text-[11px] text-inkSubtle">≈ {pl.usd}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-inkBody">{pl.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Bundles */}
          <div className="mt-12">
            <h3 className="font-display text-2xl font-bold text-inkText sm:text-3xl">
              Bundles that <span className="text-clutch-heat-light font-serif font-normal italic">save more.</span>
            </h3>
            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {BUNDLES.map((b) => (
                <div key={b.name} className="flex flex-col justify-between rounded-2xl border border-heatMagenta/25 bg-white p-6 shadow-[0_10px_30px_rgba(255,46,136,0.06)]">
                  <div>
                    <div className="font-display text-base font-bold text-inkText">{b.name}</div>
                    <div className="mt-3 flex flex-wrap items-baseline gap-2">
                      <span className="font-display text-2xl font-bold text-inkText">{b.price}</span>
                      <span className="font-mono text-[11px] text-inkSubtle">≈ {b.usd}</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-inkBody">{b.detail}</p>
                  </div>
                  <Link href="#contact" className="mt-5 font-mono text-xs font-semibold text-heatMagentaDark hover:underline">
                    Add to scope →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 05 / ABOUT SECTION — DEEP PLUM-INK */}
      <section id="about" className="scroll-mt-20 bg-ink py-20 text-porcelainText sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-heatOrangeLight">
                05 / About ClutchScale
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-porcelainText sm:text-5xl">
                Operator-led studio out of{" "}
                <span className="text-chrome font-serif font-normal italic">West Vancouver.</span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-lilacMist">
                ClutchScale was founded by Jessie Gorcak under <strong className="text-porcelainText">1532516 B.C. LTD.</strong> in West Vancouver, British Columbia, with one mandate: give ambitious North American businesses the same cinema-grade 3D craft and autonomous AI firepower usually reserved for multi-million-dollar enterprise budgets.
              </p>
              <p className="mt-4 text-base leading-relaxed text-lilacMist">
                We don&apos;t outsource your flagship brand to generic templates or leave you juggling disconnected tools. When the stakes are high, we come in clutch—shipping your site, custom app, AI voice agent, and revenue CRM as one cohesive machine.
              </p>
            </div>

            <div className="space-y-4 lg:col-span-5">
              {[
                { icon: MapPin, title: "West Vancouver, BC · North America", desc: "Headquartered in Metro Vancouver, deploying systems for Canadian and U.S. businesses." },
                { icon: Cpu, title: "Proprietary AI-Native Stack", desc: "ClutchMotion 3D, ClutchCore Apps, ClutchVoice AI, ClutchFlow Automation, and ClutchCRM." },
                { icon: ShieldCheck, title: "Verified Corporate Entity", desc: "Operated by 1532516 B.C. LTD. (BC1532516 · D-U-N-S 243381047) with full compliance pages." },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex gap-4 rounded-2xl border border-white/[0.10] bg-inkCard p-5">
                    <div className="bg-clutch-heat inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-porcelainText">{item.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-lilacMist">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 06 / FAQ SECTION — CLEAN WARM WHITE (PORCELAIN) */}
      <section
        id="faq"
        className="scroll-mt-20 border-t border-[#E6DFEB] bg-porcelain py-20 text-inkText sm:py-28"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-heatMagentaDark">
              06 / FAQ
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-inkText sm:text-5xl">
              Straight{" "}
              <span className="text-clutch-heat-light font-serif font-normal italic">answers.</span>
            </h2>
          </div>
          <div className="mt-10">
            <FaqSection />
          </div>
        </div>
      </section>

      {/* 07 / CONTACT / BOOKING SECTION — DEEP PLUM-INK */}
      <section id="contact" className="scroll-mt-20 border-t border-white/[0.08] bg-[#0D0814] py-20 text-porcelainText sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-heatOrangeLight">
                07 / Book a Build
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-porcelainText sm:text-5xl">
                Ready to come in{" "}
                <span className="text-chrome font-serif font-normal italic">clutch?</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-lilacMist">
                Share your goals and target timeline. Your brief goes straight into our engineering pipeline—we&apos;ll reply within one business day with a concrete technical plan and fixed milestone quote.
              </p>

              <div className="mt-8 space-y-3 rounded-2xl border border-white/[0.10] bg-inkCard p-5 font-mono text-xs">
                <div className="flex items-center gap-2 text-heatOrangeLight">
                  <Globe className="h-4 w-4" />
                  <span>CLUTCHSCALE · 1532516 B.C. LTD.</span>
                </div>
                <div className="text-lilacMist">Address: Suite 200 – 100 Park Royal South, West Vancouver, BC V7T 1A2</div>
                <div className="text-lilacMist">Coverage: Canada &amp; United States (Remote &amp; Metro Vancouver)</div>
                <div className="text-lilacMist">
                  Corporate Verification:{" "}
                  <Link href="/company" className="text-heatMagentaLight underline underline-offset-2">
                    /company
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <BookingForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
