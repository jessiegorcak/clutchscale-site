"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import {
  PORTFOLIO_INDUSTRIES,
  PORTFOLIO_DEMOS,
  type PortfolioIndustry,
  type PortfolioDemo,
} from "@/data/portfolio";

type Filter = "All" | PortfolioIndustry;
const FILTERS: Filter[] = [
  "All",
  ...PORTFOLIO_INDUSTRIES.filter(
    (industry) =>
      industry !== "Home Services" || PORTFOLIO_DEMOS.some((demo) => demo.sector === industry),
  ),
];

/** Poster image with muted preview loop: plays on hover (desktop) AND autoplays in view / on tap (mobile). */
function PreviewMedia({ demo, sizes }: { demo: PortfolioDemo; sizes?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const coarse = !window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    setIsTouch(coarse);
    if (!coarse || !demo.preview) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting && !manualPaused) {
          setActive(true);
        } else {
          const v = videoRef.current;
          if (v) v.pause();
          setActive(false);
          setReady(false);
        }
      },
      { threshold: 0.65, rootMargin: "-8% 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [demo.preview, manualPaused]);

  const canHoverPreview = () =>
    !!demo.preview &&
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const startHover = () => {
    if (canHoverPreview()) setActive(true);
  };
  const stopHover = () => {
    if (isTouch) return;
    const v = videoRef.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
    setReady(false);
    setActive(false);
  };

  const toggleTouchPreview = () => {
    if (!demo.preview) return;
    if (active) {
      setManualPaused(true);
      const v = videoRef.current;
      if (v) v.pause();
      setActive(false);
      setReady(false);
    } else {
      setManualPaused(false);
      setActive(true);
    }
  };

  useEffect(() => {
    const v = videoRef.current;
    if (active && v) {
      v.play().catch(() => setReady(false));
    }
  }, [active]);

  return (
    <div
      ref={wrapRef}
      className="relative aspect-[16/10] w-full overflow-hidden bg-ink"
      onPointerEnter={startHover}
      onPointerLeave={stopHover}
    >
      <img
        src={demo.thumbnail}
        alt={demo.thumbnailAlt}
        width={1280}
        height={800}
        sizes={sizes}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
      />
      {active && demo.preview && (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setReady(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}
        >
          <source src={demo.preview.webm} type="video/webm" />
          <source src={demo.preview.mp4} type="video/mp4" />
        </video>
      )}
      {isTouch && demo.preview && (
        <button
          type="button"
          onClick={toggleTouchPreview}
          aria-label={active && ready ? `Live Preview for ${demo.name} — tap to pause` : `Tap Preview for ${demo.name}`}
          className="absolute bottom-2.5 right-2.5 z-10 inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/25 bg-ink/80 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white backdrop-blur-md active:scale-95"
        >
          <span className={`h-2 w-2 rounded-full ${active && ready ? "bg-heatOrange animate-pulse" : "bg-white/60"}`} />
          {active && ready ? "Live Preview" : "Tap Preview"}
        </button>
      )}
    </div>
  );
}

function CardActions({ demo, compact, contactHref = '#contact' }: { demo: PortfolioDemo; compact?: boolean; contactHref?: string }) {
  const pad = compact ? "min-h-[44px] px-4 py-2.5 text-[13px]" : "min-h-[44px] px-6 py-3 text-sm";
  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={demo.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Launch live site: ${demo.name} (opens in a new tab)`}
        className={`btn-clutch-heat inline-flex items-center gap-2 rounded-full font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heatMagenta ${pad}`}
      >
        Launch Live Site
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </a>
      <Link
        href={contactHref}
        aria-label={`Build Something Like This: ${demo.name}`}
        className={`btn-chrome-light inline-flex items-center gap-2 rounded-full font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heatMagenta ${compact ? "min-h-[44px] px-4 py-2.5 text-[13px]" : "min-h-[44px] px-5 py-3 text-sm"}`}
      >
        Build Something Like This
      </Link>
    </div>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2 font-mono text-[11px]" aria-label="Features">
      {tags.map((t) => (
        <li
          key={t}
          className="rounded-full border border-[#E6DFEB] bg-pearl px-2.5 py-0.5 text-inkBody"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

function FlagshipCard({ demo, contactHref }: { demo: PortfolioDemo; contactHref?: string }) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-[#E4DCEB] bg-white shadow-[0_24px_70px_rgba(18,11,24,0.08)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-heatMagenta/45 hover:shadow-[0_32px_86px_rgba(255,46,136,0.14)]">
      <div className="grid lg:grid-cols-12">
        <div className="relative lg:col-span-7">
          <PreviewMedia demo={demo} sizes="(min-width: 1024px) 58vw, 100vw" />
          <span className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-ink/85 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-porcelainText backdrop-blur-md">
            <Sparkles className="h-3 w-3 text-heatOrangeLight" />
            {demo.badge ?? "Flagship Build"}
          </span>
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider">
              <span className="font-semibold text-heatMagentaDark">{demo.sector}</span>
              <span className="text-inkSubtle">{demo.industry}</span>
            </div>
            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-inkText sm:text-3xl">
              {demo.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-inkBody">{demo.summary}</p>
            {demo.specs && demo.specs.length > 0 && (
              <dl className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-[#EFE9F3] bg-porcelain p-3.5 font-mono text-[11px]">
                {demo.specs.map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-inkSubtle">{k}</dt>
                    <dd className="mt-0.5 font-semibold text-inkText">{v}</dd>
                  </div>
                ))}
              </dl>
            )}
            <div className="mt-5">
              <Tags tags={demo.tags} />
            </div>
          </div>

          <div className="mt-7 border-t border-[#EFE9F3] pt-5">
            <CardActions demo={demo} contactHref={contactHref} />
          </div>
        </div>
      </div>
    </article>
  );
}

function DemoCard({ demo, contactHref }: { demo: PortfolioDemo; contactHref?: string }) {
  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E6DFEB] bg-white shadow-[0_12px_36px_rgba(18,11,24,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-heatMagenta/45 hover:shadow-[0_20px_54px_rgba(255,46,136,0.11)]">
      <div>
        <div className="relative">
          <PreviewMedia demo={demo} sizes="(min-width: 1280px) 31vw, (min-width: 768px) 48vw, 100vw" />
          {demo.badge && (
            <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-ink/80 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-porcelainText backdrop-blur-md">
              {demo.badge}
            </span>
          )}
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-wider">
            <span className="font-semibold text-heatMagentaDark">{demo.sector}</span>
            <span className="truncate text-inkSubtle">{demo.industry}</span>
          </div>
          <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-inkText">
            {demo.name}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-inkBody">{demo.summary}</p>
          <div className="mt-4">
            <Tags tags={demo.tags} />
          </div>
        </div>
      </div>

      <div className="border-t border-[#F0EAF4] px-5 py-4 sm:px-6">
        <CardActions demo={demo} compact contactHref={contactHref} />
      </div>
    </article>
  );
}

export function PortfolioGallery({ contactHref }: { contactHref?: string } = {}) {
  const [filter, setFilter] = useState<Filter>("All");

  const flagship = PORTFOLIO_DEMOS.find((d) => d.flagship) ?? PORTFOLIO_DEMOS[0];
  const rest = PORTFOLIO_DEMOS.filter((d) => d.id !== flagship.id);

  const count = (f: Filter) =>
    f === "All"
      ? PORTFOLIO_DEMOS.length
      : PORTFOLIO_DEMOS.filter((d) => d.sector === f).length;

  const showFlagship = filter === "All" || flagship.sector === filter;
  const visible =
    filter === "All" ? rest : rest.filter((d) => d.sector === filter);

  return (
    <>
      <div className="mt-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <p className="text-sm leading-relaxed text-inkBody">
            {PORTFOLIO_DEMOS.length} live interactive builds across real estate, luxury retail, freight,
            fitness, commerce and hospitality. Filter by industry, hover any card to preview it, and open any build live.
          </p>
        </div>
        <div
          role="group"
          aria-label="Filter demos by industry"
          className="flex flex-wrap gap-2 lg:max-w-2xl lg:justify-end"
        >
          {FILTERS.map((f) => {
            const on = f === filter;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(f)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heatMagenta ${
                  on
                    ? "border-transparent bg-ink text-porcelainText shadow-[0_6px_20px_rgba(18,11,24,0.18)]"
                    : "border-[#DDD4E6] bg-white text-inkText hover:border-heatMagenta/55 hover:text-heatMagentaDark"
                }`}
              >
                {f}
                <span className={`text-[10px] ${on ? "text-heatOrangeLight" : "text-inkSubtle"}`}>{count(f)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {showFlagship && (
        <div className="mt-8">
          <FlagshipCard demo={flagship} contactHref={contactHref} />
        </div>
      )}

      <p className="sr-only" aria-live="polite">
        Showing {visible.length + (showFlagship ? 1 : 0)}{" "}
        {visible.length + (showFlagship ? 1 : 0) === 1 ? "demo" : "demos"}
        {filter === "All" ? "" : ` in ${filter}`}
      </p>

      {visible.length > 0 && (
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((d) => (
            <DemoCard key={d.id} demo={d} contactHref={contactHref} />
          ))}
        </div>
      )}
    </>
  );
}
