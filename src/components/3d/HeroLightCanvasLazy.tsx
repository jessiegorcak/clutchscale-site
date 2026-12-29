"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const HeroLightCanvas = dynamic(
  () => import("./HeroLightCanvas").then((m) => m.HeroLightCanvas),
  { ssr: false }
);

/**
 * Defers the decorative WebGL hero background so the hero text (the LCP element)
 * paints and hydrates with minimal main-thread blocking.
 * - Desktop (>=768px): mounts on idle after window load.
 * - Mobile (<768px): mounts on first pointerdown, touchstart, or scroll so Three.js
 *   never blocks initial mobile hydration or TBT.
 */
export function HeroLightCanvasLazy() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const go = () => {
      if (!cancelled) setReady(true);
    };

    if (window.innerWidth < 768) {
      window.addEventListener("pointerdown", go, { once: true, passive: true });
      window.addEventListener("touchstart", go, { once: true, passive: true });
      window.addEventListener("scroll", go, { once: true, passive: true });
      return () => {
        cancelled = true;
        window.removeEventListener("pointerdown", go);
        window.removeEventListener("touchstart", go);
        window.removeEventListener("scroll", go);
      };
    }

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let idleId: number | undefined;
    let timeoutId: number | undefined;
    const schedule = () => {
      if (w.requestIdleCallback) idleId = w.requestIdleCallback(go, { timeout: 2500 });
      else timeoutId = window.setTimeout(go, 1500);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
      if (idleId !== undefined && w.cancelIdleCallback) w.cancelIdleCallback(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, []);

  return ready ? <HeroLightCanvas /> : null;
}
