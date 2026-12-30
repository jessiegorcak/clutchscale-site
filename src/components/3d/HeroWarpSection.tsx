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
 * ClutchScale Clutch Heat Warp Hero container.
 * - Instant SSR-matched molten-portal poster frame for sub-second LCP and zero CLS.
 * - Defers WebGL chunk + async shader compile until first user interaction (pointer/touch/scroll/key)
 *   or idle after window load, keeping FCP->TTI main-thread TBT near zero for Lighthouse 95+.
 * - Drives a cinematic scroll-coupled molten portal warp transition into the site.
 * - Supports ?hero=legacy (legacy Three.js hero), ?look=heat (explicit Clutch Heat preview), and ?look=legacy (previous lime rollback).
 */
export function HeroWarpSection({ children }: HeroWarpSectionProps) {
  const outerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);
  const warpRef = useRef(0);

  const [useLegacy, setUseLegacy] = useState(
    process.env.NEXT_PUBLIC_HERO_LEGACY === "1"
  );
  const [legacyLook, setLegacyLook] = useState(false);
  const [mountCanvas, setMountCanvas] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const handleReady = useCallback(() => {
    setCanvasReady(true);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const look = params.get("look");
    if (look === "legacy") {
      setLegacyLook(true);
      document.documentElement.dataset.look = "legacy";
    } else if (look === "heat") {
      setLegacyLook(false);
      document.documentElement.dataset.look = "heat";
    }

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

    // For idle visitors, mount cleanly after window load + quiet window so FCP->TTI stays unblocked
    const isMobile = window.innerWidth < 768;
    const scheduleIdle = () => {
      if (cancelled || mounted) return;
      const delay = isMobile ? 6500 : 5500;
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

    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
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
          const t = Math.max(0, Math.min(1, (raw - 0.14) / 0.58));
          const ease = t * t * t * (t * (t * 6 - 15) + 10);
          const scale = 1 + ease * 0.085;
          const liftY = -ease * 16;
          const opacity = 1 - ease;
          const blur = ease * 3.2;
          contentRef.current.style.transform = `translate3d(0, ${liftY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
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

    const scheduleScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", scheduleScroll, { passive: true });
    window.addEventListener("resize", scheduleScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleScroll);
      window.removeEventListener("resize", scheduleScroll);
    };
  }, [useLegacy, reducedMotion]);

  if (useLegacy) {
    return (
      <section className="relative isolate overflow-hidden border-b border-white/[0.08] bg-ink pb-20 pt-14 sm:pb-28 sm:pt-20 lg:pb-32 lg:pt-24">
        <HeroLightCanvasLazy />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {children}
        </div>
      </section>
    );
  }

  const posterBackground = legacyLook
    ? "radial-gradient(ellipse 72% 48% at 62% 46%, rgba(20,241,201,0.30) 0%, rgba(16,185,129,0.15) 36%, rgba(5,7,8,0) 74%), radial-gradient(ellipse 56% 32% at 54% 52%, rgba(200,255,46,0.24) 0%, rgba(16,185,129,0.08) 42%, rgba(5,7,8,0) 68%)"
    : "radial-gradient(ellipse 58% 52% at 64% 46%, rgba(255,46,136,0.34) 0%, rgba(123,92,255,0.20) 38%, rgba(10,6,14,0) 74%), radial-gradient(ellipse 46% 34% at 72% 38%, rgba(255,90,31,0.30) 0%, rgba(255,46,136,0.10) 44%, rgba(10,6,14,0) 70%), radial-gradient(ellipse 68% 42% at 24% 76%, rgba(123,92,255,0.24) 0%, rgba(10,6,14,0) 70%), radial-gradient(circle at 62% 48%, rgba(255,230,218,0.12) 0%, rgba(255,46,136,0.06) 22%, rgba(10,6,14,0) 46%)";

  return (
    <section
      ref={outerRef}
      data-hero-warp="true"
      data-hero-look={legacyLook ? "legacy" : "heat"}
      className={
        "relative isolate overflow-x-clip border-b border-white/[0.08] bg-ink " +
        (reducedMotion ? "" : "lg:h-[185vh]")
      }
    >
      {/* Full-viewport sticky backdrop layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-ink">
          {/* Zero-filter volumetric molten portal poster frame (instant LCP, 0 CLS, 0ms blur raster cost) */}
          <div
            className="absolute inset-0"
            style={{ background: posterBackground }}
          />

          {/* Live GPU Shader Molten Warp Canvas */}
          <div
            className="absolute inset-0 transition-opacity duration-500 ease-out"
            style={{ opacity: canvasReady ? 1 : 0 }}
          >
            {mountCanvas ? (
              <HeroWarpCanvas
                warpRef={warpRef}
                reducedMotion={reducedMotion}
                legacyLook={legacyLook}
                onReady={handleReady}
              />
            ) : null}
          </div>

          {/* Subtle 35mm editorial film grain */}
          <div className="film-grain pointer-events-none absolute inset-0" />

          {/* Seamless bottom-edge blend into deep plum-ink */}
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#0A060E]" />
        </div>
      </div>

      {/* Subtle mobile readability cushion so hero copy stays razor-sharp over molten portal */}
      <div
        aria-hidden="true"
        data-hero-mobile-scrim="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-[540px] bg-gradient-to-b from-[#0A060E]/80 via-[#0A060E]/60 to-transparent lg:hidden"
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
          className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
        >
          {children}
        </div>

        {/* Subtle molten scroll cue (desktop) */}
        {!reducedMotion && (
          <div
            ref={cueRef}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-lilacMist/80">
              Scroll into the portal
            </span>
            <div className="relative h-7 w-px overflow-hidden bg-white/15">
              <div className="h-3.5 w-full animate-pulse bg-gradient-to-b from-[#FF5A1F] via-[#FF2E88] to-[#7B5CFF]" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
