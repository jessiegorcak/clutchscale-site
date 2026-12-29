"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";

const HeroWarpCanvas = dynamic(
  () => import("./HeroWarpCanvas").then((m) => m.HeroWarpCanvas),
  { ssr: false }
);

const HeroLightCanvasLazy = dynamic(
  () => import("./HeroLightCanvasLazy").then((m) => m.HeroLightCanvasLazy),
  { ssr: false }
);

interface HeroWarpSectionProps {
  children: React.ReactNode;
}

/**
 * ClutchScale Warp Hero container.
 * - Instant SSR-matched atmospheric poster frame for sub-second LCP and zero CLS.
 * - Defers WebGL chunk + async shader compile until first user interaction (pointer/touch/scroll/key)
 *   or idle after window load, keeping FCP->TTI main-thread TBT near zero for Lighthouse 95+.
 * - Drives a cinematic scroll-coupled hyperspace warp transition ("and then it goes through") into the site.
 * - Supports instant rollback to the legacy Three.js hero via NEXT_PUBLIC_HERO_LEGACY=1 or ?hero=legacy.
 */
export function HeroWarpSection({ children }: HeroWarpSectionProps) {
  const outerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);
  const warpRef = useRef(0);

  const [useLegacy, setUseLegacy] = useState(
    process.env.NEXT_PUBLIC_HERO_LEGACY === "1"
  );
  const [mountCanvas, setMountCanvas] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const handleReady = useCallback(() => {
    setCanvasReady(true);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("hero") === "legacy") {
      setUseLegacy(true);
      return;
    }

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(mq.matches);
    syncMotion();
    mq.addEventListener?.("change", syncMotion);

    let cancelled = false;
    let mounted = false;
    let idleId: number | undefined;
    let timerId: number | undefined;

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    const triggerMount = () => {
      if (cancelled || mounted) return;
      mounted = true;
      cleanupListeners();
      setMountCanvas(true);
    };

    const cleanupListeners = () => {
      window.removeEventListener("pointermove", triggerMount);
      window.removeEventListener("pointerdown", triggerMount);
      window.removeEventListener("touchstart", triggerMount);
      window.removeEventListener("scroll", triggerMount);
      window.removeEventListener("wheel", triggerMount);
      window.removeEventListener("keydown", triggerMount);
      window.removeEventListener("load", scheduleIdle);
      if (idleId !== undefined && w.cancelIdleCallback) w.cancelIdleCallback(idleId);
      if (timerId !== undefined) window.clearTimeout(timerId);
    };

    // Instant activation on any real user interaction
    window.addEventListener("pointermove", triggerMount, { once: true, passive: true });
    window.addEventListener("pointerdown", triggerMount, { once: true, passive: true });
    window.addEventListener("touchstart", triggerMount, { once: true, passive: true });
    window.addEventListener("scroll", triggerMount, { once: true, passive: true });
    window.addEventListener("wheel", triggerMount, { once: true, passive: true });
    window.addEventListener("keydown", triggerMount, { once: true, passive: true });

    // For idle visitors, mount cleanly after window load + idle so FCP->TTI main thread stays unblocked
    const isMobile = window.innerWidth < 768;
    const scheduleIdle = () => {
      if (cancelled || mounted) return;
      const delay = isMobile ? 3200 : 2200;
      timerId = window.setTimeout(() => {
        if (cancelled || mounted) return;
        if (w.requestIdleCallback) {
          idleId = w.requestIdleCallback(triggerMount, { timeout: 1500 });
        } else {
          triggerMount();
        }
      }, delay);
    };

    if (document.readyState === "complete") {
      scheduleIdle();
    } else {
      window.addEventListener("load", scheduleIdle, { once: true });
    }

    return () => {
      cancelled = true;
      mq.removeEventListener?.("change", syncMotion);
      cleanupListeners();
    };
  }, []);

  useEffect(() => {
    if (useLegacy || reducedMotion) return;

    const updateScroll = () => {
      const outer = outerRef.current;
      if (!outer) return;
      const rect = outer.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const scrollable = Math.max(1, outer.offsetHeight - vh);
      const raw = Math.max(0, Math.min(1, -rect.top / scrollable));

      warpRef.current = raw;

      const isDesktop = window.innerWidth >= 1024;
      if (contentRef.current) {
        if (isDesktop) {
          const t = Math.max(0, Math.min(1, (raw - 0.16) / 0.56));
          const ease = t * t * (3 - 2 * t);
          const scale = 1 + ease * 0.075;
          const opacity = 1 - ease;
          const blur = ease * 3.5;
          contentRef.current.style.transform = `scale(${scale.toFixed(4)})`;
          contentRef.current.style.opacity = opacity.toFixed(3);
          contentRef.current.style.filter = blur > 0.1 ? `blur(${blur.toFixed(2)}px)` : "none";
          contentRef.current.style.pointerEvents = opacity < 0.25 ? "none" : "auto";
        } else {
          contentRef.current.style.transform = "";
          contentRef.current.style.opacity = "";
          contentRef.current.style.filter = "";
          contentRef.current.style.pointerEvents = "auto";
        }
      }

      if (cueRef.current) {
        const cueOpacity = Math.max(0, 1 - raw * 6.5);
        cueRef.current.style.opacity = cueOpacity.toFixed(3);
      }
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, [useLegacy, reducedMotion]);

  if (useLegacy) {
    return (
      <section className="relative isolate overflow-hidden border-b border-white/[0.07] pb-20 pt-14 sm:pb-28 sm:pt-20 lg:pb-32 lg:pt-24">
        <HeroLightCanvasLazy />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {children}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={outerRef}
      data-hero-warp="true"
      className={
        "relative isolate overflow-x-clip border-b border-white/[0.07] bg-[#050708] " +
        (reducedMotion ? "" : "lg:h-[185vh]")
      }
    >
      {/* Full-viewport sticky backdrop layer (works cleanly on both desktop and mobile) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#050708]">
          {/* Rich SSR-matching volumetric aurora poster frame (instant LCP, 0 CLS, seamless transition into live WebGL) */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 68% 58% at 62% 46%, rgba(20,241,201,0.28) 0%, rgba(16,185,129,0.14) 36%, rgba(5,7,8,0) 74%), radial-gradient(ellipse 52% 38% at 54% 52%, rgba(200,255,46,0.22) 0%, rgba(5,7,8,0) 65%), radial-gradient(ellipse 78% 42% at 24% 72%, rgba(16,185,129,0.16) 0%, rgba(5,7,8,0) 68%)",
            }}
          />
          <div
            className="absolute -inset-x-12 top-1/2 h-44 -translate-y-1/2 -rotate-6 opacity-70 blur-3xl"
            style={{
              background:
                "linear-gradient(90deg, rgba(16,185,129,0) 0%, rgba(20,241,201,0.40) 38%, rgba(200,255,46,0.44) 62%, rgba(16,185,129,0) 100%)",
            }}
          />
          <div
            className="absolute -inset-x-16 top-[38%] h-24 rotate-3 opacity-55 blur-2xl"
            style={{
              background:
                "linear-gradient(90deg, rgba(20,241,201,0) 10%, rgba(200,255,46,0.34) 48%, rgba(20,241,201,0.42) 76%, rgba(16,185,129,0) 100%)",
            }}
          />

          {/* Live GPU Shader Warp Canvas */}
          <div
            className="absolute inset-0 transition-opacity duration-500 ease-out"
            style={{ opacity: canvasReady ? 1 : 0 }}
          >
            {mountCanvas ? (
              <HeroWarpCanvas
                warpRef={warpRef}
                reducedMotion={reducedMotion}
                onReady={handleReady}
              />
            ) : null}
          </div>

          {/* Subtle bottom-edge blend into obsidian page */}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#050708]" />
        </div>
      </div>

      {/* Subtle mobile readability cushion so body copy stays crisp over bright plasma ribbons */}
      <div
        aria-hidden="true"
        data-hero-mobile-scrim="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-[540px] bg-gradient-to-b from-[#050708]/70 via-[#050708]/55 to-transparent lg:hidden"
      />

      {/* Hero Foreground Content */}
      <div
        className={
          "relative z-10 w-full " +
          (reducedMotion
            ? "pb-20 pt-14 sm:pb-28 sm:pt-20 lg:pb-32 lg:pt-24"
            : "pb-28 pt-14 sm:pb-32 sm:pt-20 lg:sticky lg:top-16 lg:flex lg:min-h-[calc(100svh-4rem)] lg:items-center lg:py-16")
        }
      >
        <div
          ref={contentRef}
          className="mx-auto w-full max-w-7xl px-4 will-change-transform sm:px-6 lg:px-8"
        >
          {children}
        </div>

        {/* Subtle warp scroll cue (desktop) */}
        {!reducedMotion && (
          <div
            ref={cueRef}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-mist/85">
              Scroll to engage warp
            </span>
            <div className="relative h-7 w-px overflow-hidden bg-white/15">
              <div className="h-3 w-full animate-pulse bg-gradient-to-b from-limeSignal to-tealKinetic" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
