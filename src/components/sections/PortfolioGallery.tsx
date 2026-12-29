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
const FILTERS: Filter[] = ["All", ...PORTFOLIO_INDUSTRIES];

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
      className="relative aspect-[16/10] w-full overflow-hidden bg-black"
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
          aria-label={active ? `Pause preview for ${demo.name}` : `Play preview for ${demo.name}`}
          className="absolute bottom-2.5 right-2.5 z-10 inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white backdrop-blur-md active:scale-95"
        >
          <span className={`h-2 w-2 rounded-full ${active && ready ? "bg-limeSignal animate-pulse" : "bg-white/60"}`} />
          {active && ready ? "Live Preview" : "Tap Preview"}
        </button>
      )}
    </div>
  );
}

function CardActions({ demo, compact }: { demo: PortfolioDemo; compact?: boolean }) {
  const pad = compact ? "min-h-[44px] px-4 py-2.5 text-[13px]" : "min-h-[44px] px-6 py-3 text-sm";
  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={demo.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Launch live site: ${demo.name} (opens in a new tab)`}
        className={`inline-flex items-center gap-2 rounded-full bg-limeSignal font-semibold text-[#050708] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-limeSignal ${pad}`}
      >
        Launch Live Site
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </a>
      <Link
        href="#contact"
        aria-label={`Build Something Like This: ${demo.name}`}
        className={`inline-flex items-center gap-2 rounded-full border border-white/15 font-semibold text-chalk transition hover:border-limeSignal/50 hover:text-limeSignal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-limeSignal ${compact ? "min-h-[44px] px-4 py-2.5 text-[13px]" : "min-h-[44px] px-5 py-3 text-sm"}`}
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
        <li key={t} className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 text-chalk">
          {t}
        </li>
      ))}
    </ul>
  );
}

function FlagshipCard({ demo }: { demo: PortfolioDemo }) {
  const host = demo.url.replace(/^https?:\/\//, "");
  return (
    <article
      aria-labelledby={`demo-${demo.id}`}
      className="group overflow-hidden rounded-3xl border border-[#1F3036] bg-gradient-to-br from-[#0D161A] via-[#0B1012] to-[#06090B]"
    >
      <div className="grid lg:grid-cols-12">
        <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-tealKinetic/30 bg-tealKinetic/10 px-3 py-1 font-mono text-[11px] text-tealKinetic">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {demo.badge ?? "FLAGSHIP PRODUCTION BUILD"}
            </div>
            <h3 id={`demo-${demo.id}`} className="mt-5 font-display text-3xl font-bold text-chalk sm:text-4xl">
              {demo.name}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-mist sm:text-base">{demo.summary}</p>
            <div className="mt-6">
              <Tags tags={demo.tags} />
            </div>
          </div>
          <div className="mt-8">
            <CardActions demo={demo} />
          </div>
        </div>

        <div className="relative flex flex-col justify-between border-t border-white/[0.08] bg-[#05080A] p-7 lg:col-span-5 lg:border-l lg:border-t-0">
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background:
                "radial-gradient(circle at 75% 25%, rgba(20, 241, 201, 0.16), transparent 55%), radial-gradient(circle at 25% 80%, rgba(200, 255, 46, 0.12), transparent 55%)",
            }}
          />
          <div className="relative z-10 flex items-center justify-between gap-3 font-mono text-[11px] text-mist">
            <span className="truncate">{host}</span>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-limeSignal">
              <span className="h-1.5 w-1.5 rounded-full bg-limeSignal" /> LIVE v4
            </span>
          </div>

          <a
            href={demo.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Launch live site: ${demo.name} (opens in a new tab)`}
            tabIndex={-1}
            className="relative z-10 my-5 block overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl"
          >
            <PreviewMedia demo={demo} />
          </a>

          {demo.specs && (
            <div className="relative z-10 space-y-2 rounded-2xl border border-white/10 bg-[#0B1012]/90 p-4 backdrop-blur-md">
              {demo.specs.map(([k, v]) => (
                <div
                  key={k}
                  className="flex items-center justify-between border-b border-white/[0.06] pb-1.5 text-xs last:border-b-0 last:pb-0"
                >
                  <span className="text-mist">{k}</span>
                  <span className="font-mono text-[11px] text-chalk">{v}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function DemoCard({ demo }: { demo: PortfolioDemo }) {
  return (
    <article
      aria-labelledby={`demo-${demo.id}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-[#1F3036] bg-gradient-to-b from-[#0D161A] to-[#070A0C] transition duration-300 hover:border-limeSignal/30 hover:shadow-[0_20px_60px_-30px_rgba(200,255,46,0.35)]"
    >
      <a
        href={demo.url}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        className="relative block border-b border-white/[0.08]"
      >
        <PreviewMedia demo={demo} />
        <span className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/15 bg-[#050708]/75 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-chalk backdrop-blur-md">
          {demo.industry}
        </span>
        <span className="pointer-events-none absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-limeSignal/30 bg-[#050708]/75 px-2.5 py-1 font-mono text-[10px] text-limeSignal backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-limeSignal" /> LIVE
        </span>
        <span className="sr-only">Launch live site: {demo.name} (opens in a new tab)</span>
      </a>
      <div className="flex flex-1 flex-col p-6">
        <div className="font-mono text-[11px] uppercase tracking-widest text-tealKinetic">
          {demo.categories.join(" · ")}
        </div>
        <h3 id={`demo-${demo.id}`} className="mt-2 font-display text-xl font-bold text-chalk sm:text-2xl">
          {demo.name}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-mist">{demo.summary}</p>
        <div className="mt-5">
          <Tags tags={demo.tags} />
        </div>
        <div className="mt-auto pt-6">
          <CardActions demo={demo} compact />
        </div>
      </div>
    </article>
  );
}

export function PortfolioGallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const flagship = PORTFOLIO_DEMOS.find((d) => d.flagship) ?? PORTFOLIO_DEMOS[0];
  const rest = PORTFOLIO_DEMOS.filter((d) => d !== flagship);
  const showFlagship = filter === "All" || flagship.sector === filter;
  const visible = filter === "All" ? rest : rest.filter((d) => d.sector === filter);
  const count = (f: Filter) =>
    f === "All" ? PORTFOLIO_DEMOS.length : PORTFOLIO_DEMOS.filter((d) => d.sector === f).length;
  const industries = new Set(PORTFOLIO_DEMOS.map((d) => d.sector)).size;

  return (
    <>
      <div className="mt-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="font-mono text-xs uppercase tracking-widest text-mist">Live demo gallery</div>
          <p className="mt-2 max-w-xl text-sm text-mist">
            {PORTFOLIO_DEMOS.length} live builds across {industries} industries, from trucking and real estate to
            fitness, commerce and hospitality. Filter by industry, hover a card to preview it, and open any demo live.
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
                className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-limeSignal ${
                  on
                    ? "border-limeSignal bg-limeSignal text-[#050708]"
                    : "border-white/15 bg-white/[0.03] text-chalk hover:border-limeSignal/50 hover:text-limeSignal"
                }`}
              >
                {f}
                <span className={`text-[10px] ${on ? "text-[#050708]/70" : "text-mist"}`}>{count(f)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {showFlagship && (
        <div className="mt-8">
          <FlagshipCard demo={flagship} />
        </div>
      )}

      <p className="sr-only" aria-live="polite">
        Showing {visible.length + (showFlagship ? 1 : 0)}{" "}
        {visible.length + (showFlagship ? 1 : 0) === 1 ? "demo" : "demos"}
        {filter === "All" ? "" : ` in ${filter}`}
      </p>

      {visible.length > 0 && (
        <div className={`grid gap-6 md:grid-cols-2 xl:grid-cols-3 ${showFlagship ? "mt-8" : "mt-8"}`}>
          {visible.map((d) => (
            <DemoCard key={d.id} demo={d} />
          ))}
        </div>
      )}
    </>
  );
}
