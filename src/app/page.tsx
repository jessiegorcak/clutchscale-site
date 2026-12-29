import Link from "next/link";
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
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";
import { HeroLightCanvas } from "@/components/3d/HeroLightCanvas";
import { LiveWorkflowPanel } from "@/components/sections/LiveWorkflowPanel";
import { FaqSection } from "@/components/sections/FaqSection";
import { BookingForm } from "@/components/sections/BookingForm";

const SERVICES = [
  {
    icon: Box,
    tag: "01 / WEBGL + THREE.JS",
    title: "3D Flagship Websites",
    desc: "Cinema-grade interactive 3D landing pages and brand flagships engineered to command instant authority and convert cold traffic—with adaptive mobile tiers and sub-second LCP.",
    bullets: ["Custom GLSL shaders & 3D scenes", "Adaptive mobile & reduced-motion fallbacks", "Conversion-first copy & UX architecture"],
  },
  {
    icon: Database,
    tag: "02 / FULL-STACK ENGINEERING",
    title: "Web Apps & Backends",
    desc: "Production Next.js applications with PostgreSQL or Convex backends, role-based portals, real-time dashboards, billing, and custom API integrations built to scale cleanly.",
    bullets: ["Next.js + Postgres / Convex", "Client portals & internal ops dashboards", "Zero-downtime CI/CD & observability"],
  },
  {
    icon: Workflow,
    tag: "03 / AUTONOMOUS OPS",
    title: "AI Automation",
    desc: "Multi-step agentic workflows that eliminate manual handoffs across lead intake, quoting, onboarding, billing, and reporting so your team focuses on closing.",
    bullets: ["Event-driven webhooks & agent chains", "Instant lead enrichment & routing", "Audit trails & error-proof retries"],
  },
  {
    icon: PhoneCall,
    tag: "04 / REALTIME VOICE",
    title: "AI Voice Agents",
    desc: "24/7 natural-voice inbound and outbound AI agents over Twilio that answer in under 2 seconds, qualify prospects, handle objections, and book directly onto your calendar.",
    bullets: ["Sub-300ms conversational latency", "Missed-call recovery & speed-to-lead", "Full call recordings & CRM transcripts"],
  },
  {
    icon: Layers,
    tag: "05 / REVENUE CRM",
    title: "HighLevel CRM Systems",
    desc: "End-to-end HighLevel architecture—custom pipelines, A2P-compliant SMS/email follow-up, reputation engines, and multi-channel attribution wired directly to your site.",
    bullets: ["Custom GHL snapshots & pipelines", "Compliant SMS + email nurture sequences", "Live ROI & attribution dashboards"],
  },
];

const STEPS = [
  {
    num: "01",
    title: "Architecture & 3D Direction",
    desc: "We map your revenue bottlenecks, design the visual and 3D direction, and lock in a clear technical blueprint before a single line of code is shipped.",
  },
  {
    num: "02",
    title: "Full-Stack & 3D Engineering",
    desc: "We build your 3D flagship frontend, backend database, and custom app flows on modern Next.js infrastructure with staged previews every week.",
  },
  {
    num: "03",
    title: "Voice, AI & HighLevel Wiring",
    desc: "We connect Twilio AI voice agents, HighLevel CRM pipelines, and autonomous handoffs so every web lead and phone call routes cleanly with zero drop-off.",
  },
  {
    num: "04",
    title: "Launch, Telemetry & Scale",
    desc: "We run real-device QA, Lighthouse optimization, and live stress tests—then hand over full ownership with 30-day hypercare and optional ongoing scale support.",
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
      "Custom interactive 3D WebGL hero & motion system",
      "Conversion-engineered copy, layout & mobile optimization",
      "Postgres lead capture + SEO, sitemap & OG brand assets",
      "Reduced-motion fallback & 90+ performance tuning",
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
      "A2P-compliant SMS/email sequences & missed-call text-back",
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
      "24/7 Twilio AI Voice Agent (inbound + speed-to-lead)",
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
      { name: "Web App & Backend", price: "CAD $7,500", usd: "USD $5,230", detail: "Next.js + Postgres/Convex, auth, client portal or ops dashboard, billing, APIs." },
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
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden border-b border-white/[0.07] pb-20 pt-14 sm:pb-28 sm:pt-20 lg:pb-32 lg:pt-24">
        <HeroLightCanvas />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="min-w-0 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-limeSignal/30 bg-[#0B1012]/85 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-limeSignal backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-limeSignal shadow-[0_0_10px_#C8FF2E]" />
                North American 3D Web + AI Studio
              </div>

              <h1 className="mt-6 font-display text-[2.2rem] font-bold leading-[1.06] tracking-tight text-chalk sm:text-6xl lg:text-[4.15rem]">
                Engineered to lock in{" "}
                <span className="font-serif font-normal italic text-limeSignal">scale.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-mist sm:text-lg">
                We build cinema-grade 3D websites, full-stack web apps, autonomous AI voice agents, and HighLevel CRM engines—wired together so your brand commands the market and the handoffs run themselves.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-limeSignal px-6 py-3.5 text-sm font-semibold text-[#050708] shadow-[0_0_32px_rgba(200,255,46,0.28)] transition hover:brightness-110"
                >
                  Start a Project
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0B1012]/80 px-6 py-3.5 text-sm font-semibold text-chalk backdrop-blur-md transition hover:border-limeSignal/50 hover:text-limeSignal"
                >
                  Explore Live Work
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-steel">
                <span className="text-mist">3D WebGL</span>
                <span>·</span>
                <span className="text-mist">Full-Stack Apps</span>
                <span>·</span>
                <span className="text-mist">AI Voice Agents</span>
                <span>·</span>
                <span className="text-mist">HighLevel CRM</span>
              </div>
            </div>

            {/* Right Live Workflow-Node Panel */}
            <div className="min-w-0 lg:col-span-6">
              <LiveWorkflowPanel />
            </div>
          </div>
        </div>
      </section>

      {/* METRICS / AUTHORITY STRIP */}
      <section className="border-b border-white/[0.07] bg-[#070A0C]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4 lg:px-8">
          {[
            { val: "< 300ms", label: "AI Voice Response Target" },
            { val: "60 FPS", label: "Adaptive 3D WebGL Engine" },
            { val: "24 / 7", label: "Autonomous Lead & CRM Sync" },
            { val: "100%", label: "Client Code & Data Ownership" },
          ].map((m) => (
            <div key={m.label} className="border-l border-limeSignal/30 pl-4">
              <div className="font-display text-2xl font-bold text-chalk sm:text-3xl">{m.val}</div>
              <div className="mt-1 font-mono text-[11px] text-mist">{m.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="scroll-mt-20 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="font-mono text-xs uppercase tracking-widest text-limeSignal">
              01 / Capabilities
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-chalk sm:text-5xl">
              Built to outperform{" "}
              <span className="font-serif font-normal italic text-limeSignal">enterprise firms.</span>
            </h2>
            <p className="mt-4 text-base text-mist">
              Every discipline under one roof—so your 3D website, backend application, AI voice agent, and HighLevel CRM operate as a single revenue machine.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((svc, idx) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.title}
                  className={
                    "group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0B1012] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-limeSignal/45 hover:shadow-[0_18px_50px_rgba(200,255,46,0.08)] " +
                    (idx === 0 ? "lg:col-span-2" : "")
                  }
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10.5px] uppercase tracking-wider text-tealKinetic">
                        {svc.tag}
                      </span>
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#050708] text-limeSignal transition group-hover:border-limeSignal/50">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-chalk sm:text-2xl">
                      {svc.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-mist">{svc.desc}</p>
                  </div>

                  <ul className="mt-6 space-y-2 border-t border-white/[0.06] pt-4">
                    {svc.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2 text-xs text-chalk/90">
                        <Check className="h-3.5 w-3.5 shrink-0 text-limeSignal" />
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

      {/* HOW IT WORKS SECTION */}
      <section
        id="how-it-works"
        className="scroll-mt-20 border-y border-white/[0.07] bg-[#070A0C] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <div className="font-mono text-xs uppercase tracking-widest text-limeSignal">
                02 / How It Works
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-chalk sm:text-5xl">
                The handoffs run{" "}
                <span className="font-serif font-normal italic text-limeSignal">themselves.</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-mist">
                Most agencies hand you a pretty static site and wish you luck. ClutchScale engineers the entire conversion loop—from first 3D scroll to AI voice qualification to booked calendar event inside HighLevel.
              </p>

              <div className="mt-8 rounded-2xl border border-limeSignal/20 bg-[#0B1012] p-5">
                <div className="flex items-center gap-2 font-mono text-xs text-limeSignal">
                  <Zap className="h-4 w-4" />
                  ZERO-DROP PIPELINE GUARANTEE
                </div>
                <p className="mt-2 text-sm text-mist">
                  Every lead submission, inbound call, and SMS reply is logged to your database and CRM with live latency monitoring and fallback routing.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {STEPS.map((step) => (
                <div
                  key={step.num}
                  className="rounded-2xl border border-white/[0.08] bg-[#0B1012] p-6"
                >
                  <div className="font-mono text-xs font-medium text-limeSignal">STEP {step.num}</div>
                  <h3 className="mt-3 font-display text-lg font-bold text-chalk">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WORK / PORTFOLIO SECTION */}
      <section id="work" className="scroll-mt-20 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="font-mono text-xs uppercase tracking-widest text-limeSignal">
                03 / Featured Work
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-chalk sm:text-5xl">
                Proof in{" "}
                <span className="font-serif font-normal italic text-limeSignal">production.</span>
              </h2>
            </div>
            <Link
              href="#contact"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-limeSignal hover:underline"
            >
              Request a private walkthrough <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Flagship Pacific Peak Feature Card */}
          <div className="mt-10 overflow-hidden rounded-3xl border border-[#1F3036] bg-gradient-to-br from-[#0D161A] via-[#0B1012] to-[#06090B]">
            <div className="grid lg:grid-cols-12">
              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-tealKinetic/30 bg-tealKinetic/10 px-3 py-1 font-mono text-[11px] text-tealKinetic">
                    <Sparkles className="h-3.5 w-3.5" />
                    FLAGSHIP v4 PRODUCTION BUILD
                  </div>
                  <h3 className="mt-5 font-display text-3xl font-bold text-chalk sm:text-4xl">
                    Pacific Peak — Photoreal Flagship &amp; Scroll Cutaway
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-mist sm:text-base">
                    A 7-page luxury HVAC &amp; plumbing flagship featuring a full-bleed twilight architectural hero, a 97-frame Apple-style scroll-scrubbed inverter heat pump cutaway, an interactive 5-zone Home Comfort Explorer, a dark topographic Metro Vancouver dispatch map, and live Stripe-backed online booking.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px]">
                    {["97-Frame Scroll Cutaway", "Home Comfort Explorer", "Topographic Dispatch", "95/100 Mobile Lighthouse", "Live Booking & CRM"].map((t) => (
                      <span
                        key={t}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 text-chalk"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="https://pacific-peak-web-production.up.railway.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-limeSignal px-6 py-3 text-sm font-semibold text-[#050708] transition hover:brightness-110"
                  >
                    Launch Live Site
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <Link
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-chalk transition hover:border-limeSignal/50 hover:text-limeSignal"
                  >
                    Build Something Like This
                  </Link>
                </div>
              </div>

              {/* Live v4 Flagship Preview Panel */}
              <div className="relative flex flex-col justify-between border-t border-white/[0.08] bg-[#05080A] p-7 lg:col-span-5 lg:border-l lg:border-t-0">
                <div
                  className="pointer-events-none absolute inset-0 opacity-60"
                  style={{
                    background:
                      "radial-gradient(circle at 75% 25%, rgba(20, 241, 201, 0.16), transparent 55%), radial-gradient(circle at 25% 80%, rgba(200, 255, 46, 0.12), transparent 55%)",
                  }}
                />
                <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-mist">
                  <span>pacific-peak-web-production.up.railway.app</span>
                  <span className="inline-flex items-center gap-1.5 text-limeSignal">
                    <span className="h-1.5 w-1.5 rounded-full bg-limeSignal" /> LIVE v4
                  </span>
                </div>

                <a
                  href="https://pacific-peak-web-production.up.railway.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative z-10 my-5 block overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl"
                >
                  <img
                    src="/work/pacific-peak-v4.webp"
                    alt="Pacific Peak HVAC & Plumbing v4 Flagship — full-bleed twilight architectural hero"
                    className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                    decoding="async"
                  />
                </a>

                <div className="relative z-10 space-y-2 rounded-2xl border border-white/10 bg-[#0B1012]/90 p-4 backdrop-blur-md">
                  {[
                    ["Hardware Stage", "97-frame WebP scroll cutaway"],
                    ["Lighthouse Score", "95 Mobile · 100 Desktop"],
                    ["Conversion UX", "Live booking, rebates & 24/7 CRM"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between border-b border-white/[0.06] pb-1.5 text-xs last:border-b-0 last:pb-0">
                      <span className="text-mist">{k}</span>
                      <span className="font-mono text-[11px] text-chalk">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PACKAGES SECTION */}
      <section
        id="packages"
        className="scroll-mt-20 border-y border-white/[0.07] bg-[#070A0C] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="font-mono text-xs uppercase tracking-widest text-limeSignal">
              04 / Packages
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-chalk sm:text-5xl">
              Transparent tiers,{" "}
              <span className="font-serif font-normal italic text-limeSignal">built to scale.</span>
            </h2>
            <p className="mt-4 text-base text-mist">
              Every project is scoped cleanly with milestone pricing, full source-code ownership, and zero agency bloat.
            </p>
          </div>

          {/* Simple websites */}
          <div id="simple-websites" className="mt-12 scroll-mt-24 rounded-3xl border border-limeSignal/25 bg-gradient-to-b from-[#101A17] to-[#0B1012] p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <div className="font-mono text-xs uppercase tracking-widest text-limeSignal">Simple Websites · CAD $500 – $2,000</div>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-chalk sm:text-4xl">
                  Need a simple website?{" "}
                  <span className="font-serif font-normal italic text-limeSignal">We&apos;ve got you.</span>
                </h3>
                <p className="mt-4 text-base leading-relaxed text-mist">
                  Not every business needs 3D. If you just want a clean, professional website that brings in calls, our simple builds run from CAD $500 to $2,000 depending on how many pages and features you need. Fixed prices, no surprises.
                </p>
              </div>
              <Link
                href="#contact"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-limeSignal px-6 py-3 text-sm font-semibold text-[#050708] transition hover:brightness-110"
              >
                Get a Simple Site Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {SIMPLE_SITES.map((t) => (
                <div key={t.name} className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0B1012] p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="font-display text-lg font-bold text-chalk">{t.name}</h4>
                      <span className="rounded-full border border-limeSignal/30 px-2.5 py-0.5 font-mono text-[10px] uppercase text-limeSignal">{t.scope}</span>
                    </div>
                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="font-mono text-xs text-mist">From</span>
                      <span className="font-display text-3xl font-bold text-chalk">{t.price}</span>
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-mist">≈ {t.usd} · {t.cadence}</div>
                    <p className="mt-3 text-sm leading-relaxed text-mist">{t.desc}</p>
                    <ul className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-4">
                      {t.features.map((ft) => (
                        <li key={ft} className="flex items-start gap-2.5 text-sm text-chalk/90">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-limeSignal" />
                          <span>{ft}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link href="#contact" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-chalk transition hover:border-limeSignal/60 hover:text-limeSignal">
                    Start My Simple Site
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm text-mist">
              Pair any simple site with a <a href="#handled-for-you" className="text-limeSignal underline underline-offset-2">Handled For You care plan</a> from CAD $49/mo, and we&apos;ll look after everything behind the scenes.
            </p>
          </div>

          {/* Premium 3D & full-stack tiers */}
          <div className="mt-16 max-w-2xl">
            <div className="font-mono text-xs uppercase tracking-widest text-limeSignal">Premium 3D &amp; Full-Stack Builds</div>
            <h3 className="mt-3 font-display text-2xl font-bold text-chalk sm:text-3xl">
              Flagship builds, <span className="font-serif font-normal italic text-limeSignal">now more accessible.</span>
            </h3>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.name}
                className={
                  "relative flex flex-col justify-between rounded-2xl border p-7 transition " +
                  (pkg.featured
                    ? "border-limeSignal/70 bg-gradient-to-b from-[#101A17] to-[#0B1012] shadow-[0_0_60px_rgba(200,255,46,0.10)]"
                    : "border-white/[0.08] bg-[#0B1012]")
                }
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-bold text-chalk">{pkg.name}</h3>
                    {pkg.featured && (
                      <span className="rounded-full bg-limeSignal px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#050708]">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="font-mono text-xs text-mist">Starting at</span>
                    <span className="font-display text-4xl font-bold text-chalk">{pkg.price}</span>
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-mist">≈ {pkg.usd}</div>
                  <div className="mt-1 font-mono text-[11px] text-tealKinetic">{pkg.cadence}</div>
                  <p className="mt-4 text-sm leading-relaxed text-mist">{pkg.desc}</p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/[0.08] pt-5">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-chalk/90">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-limeSignal" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="#contact"
                  className={
                    "mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition " +
                    (pkg.featured
                      ? "bg-limeSignal text-[#050708] hover:brightness-110"
                      : "border border-white/15 bg-white/[0.03] text-chalk hover:border-limeSignal/60 hover:text-limeSignal")
                  }
                >
                  Scope This Build
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>

          <p className="mt-6 text-center font-mono text-[11px] text-mist">
            Prices in Canadian dollars (CAD) with approximate US dollar (USD) equivalents. Final scope confirmed in writing before kickoff.
          </p>

          {/* Additional offers */}
          <div className="mt-16">
            <h3 className="font-display text-2xl font-bold text-chalk sm:text-3xl">
              AI, automation &amp; CRM, <span className="font-serif font-normal italic text-limeSignal">priced to compete.</span>
            </h3>
            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {ADDONS.map((col) => (
                <div key={col.group} className="rounded-2xl border border-white/[0.08] bg-[#0B1012] p-6">
                  <div className="font-mono text-xs uppercase tracking-widest text-limeSignal">{col.group}</div>
                  <ul className="mt-5 space-y-5">
                    {col.items.map((it) => (
                      <li key={it.name} className="border-t border-white/[0.08] pt-4 first:border-t-0 first:pt-0">
                        <div className="text-sm font-semibold text-chalk">{it.name}</div>
                        <div className="mt-1 flex flex-wrap items-baseline gap-2">
                          <span className="font-display text-xl font-bold text-chalk">{it.price}</span>
                          <span className="font-mono text-[11px] text-mist">≈ {it.usd}</span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-mist">{it.detail}</p>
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
              <div className="font-mono text-xs uppercase tracking-widest text-limeSignal">Handled For You · From CAD $49/mo</div>
              <h3 className="mt-3 font-display text-2xl font-bold text-chalk sm:text-3xl">
                You run your business,{" "}
                <span className="font-serif font-normal italic text-limeSignal">we handle the tech.</span>
              </h3>
              <p className="mt-4 text-base leading-relaxed text-mist">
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
                      ? "border-limeSignal/70 bg-gradient-to-b from-[#101A17] to-[#0B1012] shadow-[0_0_60px_rgba(200,255,46,0.10)]"
                      : "border-white/[0.08] bg-[#0B1012]")
                  }
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-tealKinetic/15 text-tealKinetic">
                          <ShieldCheck className="h-5 w-5" />
                        </div>
                        <div className="font-display text-base font-bold text-chalk">{pl.name}</div>
                      </div>
                      {pl.featured && (
                        <span className="rounded-full bg-limeSignal px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#050708]">Popular</span>
                      )}
                    </div>
                    <div className="mt-4 flex flex-wrap items-baseline gap-2">
                      <span className="font-display text-3xl font-bold text-chalk">{pl.price}</span>
                      <span className="font-mono text-[11px] text-mist">≈ {pl.usd}</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-mist">{pl.desc}</p>
                    <ul className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-4">
                      {pl.features.map((ft) => (
                        <li key={ft} className="flex items-start gap-2.5 text-sm text-chalk/90">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-limeSignal" />
                          <span>{ft}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link href="#contact" className="mt-6 font-mono text-xs text-limeSignal hover:underline">
                    Let us handle it →
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Monthly plans */}
          <div className="mt-12">
            <h3 className="font-display text-2xl font-bold text-chalk sm:text-3xl">
              Growth care &amp; <span className="font-serif font-normal italic text-limeSignal">scale plans.</span>
            </h3>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {PLANS.map((pl) => (
                <div key={pl.name} className="rounded-2xl border border-white/[0.08] bg-[#0B1012] p-6">
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-tealKinetic/15 text-tealKinetic">
                      <Bot className="h-5 w-5" />
                    </div>
                    <div className="font-display text-base font-bold text-chalk">{pl.name}</div>
                  </div>
                  <div className="mt-4 flex flex-wrap items-baseline gap-2">
                    <span className="font-display text-2xl font-bold text-chalk">{pl.price}</span>
                    <span className="font-mono text-[11px] text-mist">≈ {pl.usd}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-mist">{pl.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Bundles */}
          <div className="mt-12">
            <h3 className="font-display text-2xl font-bold text-chalk sm:text-3xl">
              Bundles that <span className="font-serif font-normal italic text-limeSignal">save more.</span>
            </h3>
            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {BUNDLES.map((b) => (
                <div key={b.name} className="flex flex-col justify-between rounded-2xl border border-limeSignal/25 bg-gradient-to-b from-[#101A17] to-[#0B1012] p-6">
                  <div>
                    <div className="font-display text-base font-bold text-chalk">{b.name}</div>
                    <div className="mt-3 flex flex-wrap items-baseline gap-2">
                      <span className="font-display text-2xl font-bold text-chalk">{b.price}</span>
                      <span className="font-mono text-[11px] text-mist">≈ {b.usd}</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-mist">{b.detail}</p>
                  </div>
                  <Link href="#contact" className="mt-5 font-mono text-xs text-limeSignal hover:underline">
                    Add to scope →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="scroll-mt-20 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="font-mono text-xs uppercase tracking-widest text-limeSignal">
                05 / About ClutchScale
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-chalk sm:text-5xl">
                Operator-led engineering from{" "}
                <span className="font-serif font-normal italic text-limeSignal">Metro Vancouver.</span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-mist">
                ClutchScale was founded by Jessie Gorcak under <strong className="text-chalk">1532516 B.C. LTD.</strong> in West Vancouver, British Columbia, with one clear mandate: give ambitious North American businesses access to the same cinema-grade 3D web craft and autonomous AI infrastructure usually reserved for multi-million-dollar enterprise budgets.
              </p>
              <p className="mt-4 text-base leading-relaxed text-mist">
                We don&apos;t outsource your flagship brand to generic templates or leave you with disconnected tools. Every site, backend app, AI voice agent, and HighLevel pipeline is engineered to work as one cohesive growth engine.
              </p>
            </div>

            <div className="space-y-4 lg:col-span-5">
              {[
                { icon: MapPin, title: "West Vancouver, BC · North America", desc: "Headquartered in Metro Vancouver, deploying systems for Canadian and U.S. businesses." },
                { icon: Cpu, title: "AI-Native Stack", desc: "Next.js, Three.js WebGL, PostgreSQL/Convex, Twilio Realtime Voice, and HighLevel CRM." },
                { icon: ShieldCheck, title: "Verified Corporate Entity", desc: "Operated by 1532516 B.C. LTD. (BC1532516 · D-U-N-S 243381047) with full compliance pages." },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex gap-4 rounded-2xl border border-white/[0.08] bg-[#0B1012] p-5">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-limeSignal/10 text-limeSignal">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-chalk">{item.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-mist">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section
        id="faq"
        className="scroll-mt-20 border-t border-white/[0.07] bg-[#070A0C] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="font-mono text-xs uppercase tracking-widest text-limeSignal">
              06 / FAQ
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-chalk sm:text-5xl">
              Straight{" "}
              <span className="font-serif font-normal italic text-limeSignal">answers.</span>
            </h2>
          </div>
          <div className="mt-10">
            <FaqSection />
          </div>
        </div>
      </section>

      {/* CONTACT / BOOKING SECTION */}
      <section id="contact" className="scroll-mt-20 border-t border-white/[0.07] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <div className="font-mono text-xs uppercase tracking-widest text-limeSignal">
                07 / Book a Build
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-chalk sm:text-5xl">
                Ready to lock in{" "}
                <span className="font-serif font-normal italic text-limeSignal">scale?</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-mist">
                Share your goals and target timeline. Your brief goes straight into our engineering database—we&apos;ll reply within one business day with a concrete technical plan and fixed milestone quote.
              </p>

              <div className="mt-8 space-y-3 rounded-2xl border border-white/[0.08] bg-[#0B1012] p-5 font-mono text-xs">
                <div className="flex items-center gap-2 text-limeSignal">
                  <Globe className="h-4 w-4" />
                  <span>CLUTCHSCALE · 1532516 B.C. LTD.</span>
                </div>
                <div className="text-mist">Address: Suite 200 – 100 Park Royal South, West Vancouver, BC V7T 1A2</div>
                <div className="text-mist">Coverage: Canada &amp; United States (Remote &amp; Metro Vancouver)</div>
                <div className="text-mist">
                  Corporate Verification:{" "}
                  <Link href="/company" className="text-tealKinetic underline underline-offset-2">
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
