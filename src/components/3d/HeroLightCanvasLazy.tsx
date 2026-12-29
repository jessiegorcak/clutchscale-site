"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const HeroLightCanvas = dynamic(
  () => import("./HeroLightCanvas").then((m) => m.HeroLightCanvas),
  { ssr: false }
);

/**
 * Defers the decorative WebGL hero background until the browser is idle,
 * so the hero text (the LCP element) paints before Three.js is downloaded and initialised.
 * The hero background colour is identical before and after, so there is no layout shift.
 */
export function HeroLightCanvasLazy() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const go = () => {
      if (!cancelled) setReady(true);
    };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let idleId: number | undefined;
    let timeoutId: number | undefined;
    const schedule = () => {
      if (w.requestIdleCallback) idleId = w.requestIdleCallback(go, { timeout: 2500 });
      else timeoutId = window.setTimeout(go, 1200);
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
