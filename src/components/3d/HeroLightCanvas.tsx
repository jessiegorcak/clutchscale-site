"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  LIGHT_STREAM_VERT,
  LIGHT_STREAM_FRAG,
  FIELD_PARTICLE_VERT,
  FIELD_PARTICLE_FRAG,
  makeColor,
} from "./shaders";

function LightStreams({
  pointerRef,
  isMobile,
}: {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  isMobile: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);

  const ribbons = useMemo(() => {
    const configs = [
      { radius: 0.21, spreadY: 1.4, zBias: -0.5, speed: 1.1, phase: 0.0, colA: "#C8FF2E", colB: "#14F1C9" },
      { radius: 0.14, spreadY: 0.85, zBias: -1.3, speed: 1.38, phase: 1.5, colA: "#14F1C9", colB: "#10B981" },
      { radius: 0.17, spreadY: -1.15, zBias: -0.2, speed: 0.92, phase: 2.8, colA: "#C8FF2E", colB: "#10B981" },
      { radius: 0.11, spreadY: 1.95, zBias: -2.1, speed: 1.62, phase: 4.2, colA: "#C8FF2E", colB: "#14F1C9" },
      { radius: 0.14, spreadY: -1.85, zBias: -1.7, speed: 1.24, phase: 5.1, colA: "#14F1C9", colB: "#C8FF2E" },
      { radius: 0.09, spreadY: 0.25, zBias: -2.6, speed: 1.85, phase: 0.9, colA: "#10B981", colB: "#C8FF2E" },
    ];

    const segs = isMobile ? 64 : 110;
    const radSegs = isMobile ? 7 : 10;

    return configs.map((cfg, idx) => {
      const points: THREE.Vector3[] = [];
      const steps = 14;
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const x = (u - 0.5) * 18;
        const wave = Math.sin(u * Math.PI * 2.2 + idx * 0.85) * 1.35;
        const sweep = Math.cos(u * Math.PI * 1.4 + cfg.phase) * 0.9;
        const y = cfg.spreadY * Math.sin(u * Math.PI) + wave * 0.55;
        const z = cfg.zBias + sweep * 1.65 - Math.abs(u - 0.5) * 3.2;
        points.push(new THREE.Vector3(x, y, z));
      }
      const curve = new THREE.CatmullRomCurve3(points);
      const geometry = new THREE.TubeGeometry(curve, segs, cfg.radius, radSegs, false);

      const material = new THREE.ShaderMaterial({
        vertexShader: LIGHT_STREAM_VERT,
        fragmentShader: LIGHT_STREAM_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
        side: THREE.DoubleSide,
        uniforms: {
          uTime: { value: 0 },
          uColorA: { value: makeColor(cfg.colA) },
          uColorB: { value: makeColor(cfg.colB) },
          uSpeed: { value: cfg.speed },
          uPhase: { value: cfg.phase },
        },
      });
      return { geometry, material };
    });
  }, [isMobile]);

  const particles = useMemo(() => {
    const count = isMobile ? 110 : 240;
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const seeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 14;
      const rad = 2.0 + ((i * 73) % 100) / 16;
      positions[i * 3] = Math.cos(angle) * rad * 1.35;
      positions[i * 3 + 1] = (((i * 37) % 100) / 100 - 0.5) * 6.5;
      positions[i * 3 + 2] = -1.5 - (((i * 53) % 100) / 100) * 8.5;
      scales[i] = 0.5 + ((i * 19) % 100) / 140;
      seeds[i] = ((i * 29) % 100) / 100;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));

    const material = new THREE.ShaderMaterial({
      vertexShader: FIELD_PARTICLE_VERT,
      fragmentShader: FIELD_PARTICLE_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: typeof window !== "undefined" ? Math.min(window.devicePixelRatio, 1.75) : 1 },
        uColorA: { value: makeColor("#C8FF2E") },
        uColorB: { value: makeColor("#14F1C9") },
      },
    });
    return { geometry, material };
  }, [isMobile]);

  useEffect(() => {
    return () => {
      ribbons.forEach((r) => {
        r.geometry.dispose();
        r.material.dispose();
      });
      particles.geometry.dispose();
      particles.material.dispose();
    };
  }, [ribbons, particles]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    for (const r of ribbons) {
      r.material.uniforms.uTime.value = t;
    }
    particles.material.uniforms.uTime.value = t;

    if (groupRef.current) {
      const targetRotY = pointerRef.current.x * 0.14;
      const targetRotX = -pointerRef.current.y * 0.08;
      groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.05;
      groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {ribbons.map((r, i) => (
        <mesh key={i} geometry={r.geometry} material={r.material} />
      ))}
      <points geometry={particles.geometry} material={particles.material} />
    </group>
  );
}

export function HeroLightCanvas() {
  const pointerRef = useRef({ x: 0, y: 0 });
  const [canRender3D, setCanRender3D] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.innerWidth < 768;
    setIsMobile(mobile);

    if (reduced) {
      setCanRender3D(false);
      return;
    }

    try {
      const testCanvas = document.createElement("canvas");
      const gl = testCanvas.getContext("webgl2") || testCanvas.getContext("webgl");
      setCanRender3D(Boolean(gl));
    } catch {
      setCanRender3D(false);
    }

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 68% 42%, rgba(200, 255, 46, 0.14), transparent 64%), radial-gradient(ellipse 55% 60% at 52% 68%, rgba(20, 241, 201, 0.15), transparent 64%), radial-gradient(ellipse 40% 45% at 15% 25%, rgba(16, 185, 129, 0.10), transparent 60%), #050708",
        }}
      />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage: "radial-gradient(ellipse 80% 70% at 55% 45%, black 25%, transparent 80%)",
        }}
      />

      {canRender3D ? (
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          camera={{ position: [0, 0, 7.2], fov: 46, near: 0.1, far: 40 }}
          gl={{
            antialias: !isMobile,
            alpha: true,
            powerPreference: "high-performance",
          }}
          style={{ position: "absolute", inset: 0 }}
        >
          <LightStreams pointerRef={pointerRef} isMobile={isMobile} />
        </Canvas>
      ) : (
        <svg
          className="absolute inset-0 h-full w-full opacity-70"
          viewBox="0 0 1440 820"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <path
            d="M-80 620 C 300 540, 520 180, 960 270 C 1200 320, 1340 160, 1520 90"
            stroke="url(#csFallback1)"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M-40 690 C 360 610, 600 310, 1020 380 C 1260 420, 1360 280, 1520 220"
            stroke="url(#csFallback2)"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.75"
          />
          <defs>
            <linearGradient id="csFallback1" x1="0" y1="620" x2="1520" y2="90" gradientUnits="userSpaceOnUse">
              <stop stopColor="#14F1C9" stopOpacity="0" />
              <stop offset="0.45" stopColor="#C8FF2E" />
              <stop offset="1" stopColor="#14F1C9" />
            </linearGradient>
            <linearGradient id="csFallback2" x1="0" y1="690" x2="1520" y2="220" gradientUnits="userSpaceOnUse">
              <stop stopColor="#10B981" stopOpacity="0" />
              <stop offset="0.5" stopColor="#14F1C9" />
              <stop offset="1" stopColor="#C8FF2E" />
            </linearGradient>
          </defs>
        </svg>
      )}

      <div
        className="absolute inset-x-0 bottom-0 h-44"
        style={{ background: "linear-gradient(to top, #050708 15%, transparent)" }}
      />
    </div>
  );
}
