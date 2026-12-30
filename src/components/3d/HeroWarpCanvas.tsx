"use client";

import { useEffect, useRef } from "react";
import {
  QUAD_VERT,
  NEBULA_FRAG,
  PARTICLE_VERT,
  PARTICLE_FRAG,
  STREAK_VERT,
  STREAK_FRAG,
  POST_FRAG,
} from "./warpShaders";

export interface HeroWarpCanvasProps {
  warpRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  legacyLook?: boolean;
  onReady?: () => void;
}

interface ParallelCompileExt {
  COMPLETION_STATUS_KHR: number;
}

function createProgramAsync(
  gl: WebGLRenderingContext,
  vert: string,
  frag: string
): { program: WebGLProgram; vs: WebGLShader; fs: WebGLShader } | null {
  const vs = gl.createShader(gl.VERTEX_SHADER);
  const fs = gl.createShader(gl.FRAGMENT_SHADER);
  const program = gl.createProgram();
  if (!vs || !fs || !program) return null;
  gl.shaderSource(vs, vert);
  gl.compileShader(vs);
  gl.shaderSource(fs, frag);
  gl.compileShader(fs);
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  return { program, vs, fs };
}

export function HeroWarpCanvas({ warpRef, reducedMotion, legacyLook = false, onReady }: HeroWarpCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl =
      (canvas.getContext("webgl", {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: "high-performance",
        preserveDrawingBuffer: false,
      }) as WebGLRenderingContext | null) ||
      (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);

    if (!gl) {
      onReady?.();
      return;
    }

    const parallelExt = gl.getExtension("KHR_parallel_shader_compile") as ParallelCompileExt | null;
    const isMobile = window.innerWidth < 768;
    // Cap DPR cleanly: 1.0 on phones (silky 60fps for volumetric shaders), up to 1.75 on desktop
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.0 : 1.75);
    const fboScale = isMobile ? 0.58 : 0.88;

    let disposed = false;
    let rafId = 0;

    // Kick off all 4 shader compilations + links upfront so KHR_parallel_shader_compile runs them off-thread
    const nebEntry = createProgramAsync(gl, QUAD_VERT, NEBULA_FRAG);
    const partEntry = createProgramAsync(gl, PARTICLE_VERT, PARTICLE_FRAG);
    const strkEntry = createProgramAsync(gl, STREAK_VERT, STREAK_FRAG);
    const postEntry = createProgramAsync(gl, QUAD_VERT, POST_FRAG);

    if (!nebEntry || !partEntry || !strkEntry || !postEntry) {
      onReady?.();
      return;
    }

    const entries = [nebEntry, partEntry, strkEntry, postEntry];
    const nebulaProg = nebEntry.program;
    const particleProg = partEntry.program;
    const streakProg = strkEntry.program;
    const postProg = postEntry.program;

    // Fullscreen quad buffer
    const quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);

    // Deterministic seeded RNG
    let rng = 133742;
    const rand = () => {
      rng = (rng * 16807) % 2147483647;
      return (rng - 1) / 2147483646;
    };

    // === GPU PARTICLES (3,800 desktop / 1,500 mobile) ===
    const particleCount = isMobile ? 1500 : 3800;
    const particleData = new Float32Array(particleCount * 5);
    for (let i = 0; i < particleCount; i++) {
      const o = i * 5;
      particleData[o] = rand() * Math.PI * 2;
      particleData[o + 1] = rand();
      particleData[o + 2] = rand();
      particleData[o + 3] = 0.9 + Math.pow(rand(), 2.2) * 3.1;
      particleData[o + 4] = rand();
    }
    const particleBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, particleBuf);
    gl.bufferData(gl.ARRAY_BUFFER, particleData, gl.STATIC_DRAW);

    // === HYPERSPACE LIGHT-STREAK QUADS (420 desktop / 160 mobile) ===
    const streakCount = isMobile ? 160 : 420;
    const streakData = new Float32Array(streakCount * 6 * 6);
    const corners = [
      [0, -1],
      [1, -1],
      [0, 1],
      [0, 1],
      [1, -1],
      [1, 1],
    ];
    for (let i = 0; i < streakCount; i++) {
      const sx = rand() * Math.PI * 2;
      const sy = rand();
      const sz = rand();
      const hue = rand();
      for (let v = 0; v < 6; v++) {
        const o = (i * 6 + v) * 6;
        streakData[o] = sx;
        streakData[o + 1] = sy;
        streakData[o + 2] = sz;
        streakData[o + 3] = corners[v][0];
        streakData[o + 4] = corners[v][1];
        streakData[o + 5] = hue;
      }
    }
    const streakBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, streakBuf);
    gl.bufferData(gl.ARRAY_BUFFER, streakData, gl.STATIC_DRAW);

    // === SCENE FBO ===
    const fbo = gl.createFramebuffer();
    const sceneTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, sceneTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    let width = 1;
    let height = 1;
    let fboW = 1;
    let fboH = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (w === width && h === height) return;
      width = w;
      height = h;
      canvas.width = width;
      canvas.height = height;
      fboW = Math.max(1, Math.floor(width * fboScale));
      fboH = Math.max(1, Math.floor(height * fboScale));

      gl.bindTexture(gl.TEXTURE_2D, sceneTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, fboW, fboH, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, sceneTex, 0);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    };

    resize();

    // Smooth pointer state
    const pointer = { tx: 0, ty: 0, x: 0, y: 0, vx: 0, vy: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = -((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
      pointer.tx = Math.max(-1, Math.min(1, nx));
      pointer.ty = Math.max(-1, Math.min(1, ny));
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", resize, { passive: true });

    let isVisible = true;
    let isTabVisible = !document.hidden;
    const onVisibility = () => {
      isTabVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibility);

    const io = new IntersectionObserver(
      (entriesList) => {
        isVisible = entriesList[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      window.cancelAnimationFrame(rafId);
    };
    canvas.addEventListener("webglcontextlost", onContextLost);

    const startRenderLoop = () => {
      if (disposed) return;

      // Verify link status once compilation has completed, and free shader objects
      for (const entry of entries) {
        const ok = gl.getProgramParameter(entry.program, gl.LINK_STATUS);
        gl.deleteShader(entry.vs);
        gl.deleteShader(entry.fs);
        if (!ok) {
          onReady?.();
          return;
        }
      }

      const uNeb = {
        aPos: gl.getAttribLocation(nebulaProg, "aPos"),
        uTime: gl.getUniformLocation(nebulaProg, "uTime"),
        uResolution: gl.getUniformLocation(nebulaProg, "uResolution"),
        uMouse: gl.getUniformLocation(nebulaProg, "uMouse"),
        uMouseVel: gl.getUniformLocation(nebulaProg, "uMouseVel"),
        uWarp: gl.getUniformLocation(nebulaProg, "uWarp"),
        uWarpFlow: gl.getUniformLocation(nebulaProg, "uWarpFlow"),
        uIntro: gl.getUniformLocation(nebulaProg, "uIntro"),
        uIsMobile: gl.getUniformLocation(nebulaProg, "uIsMobile"),
        uLegacy: gl.getUniformLocation(nebulaProg, "uLegacy"),
      };

      const uPart = {
        aSeed: gl.getAttribLocation(particleProg, "aSeed"),
        aSize: gl.getAttribLocation(particleProg, "aSize"),
        aHue: gl.getAttribLocation(particleProg, "aHue"),
        uTime: gl.getUniformLocation(particleProg, "uTime"),
        uResolution: gl.getUniformLocation(particleProg, "uResolution"),
        uMouse: gl.getUniformLocation(particleProg, "uMouse"),
        uWarp: gl.getUniformLocation(particleProg, "uWarp"),
        uWarpFlow: gl.getUniformLocation(particleProg, "uWarpFlow"),
        uIntro: gl.getUniformLocation(particleProg, "uIntro"),
        uDpr: gl.getUniformLocation(particleProg, "uDpr"),
        uLegacy: gl.getUniformLocation(particleProg, "uLegacy"),
      };

      const uStrk = {
        aSeed: gl.getAttribLocation(streakProg, "aSeed"),
        aCorner: gl.getAttribLocation(streakProg, "aCorner"),
        aHue: gl.getAttribLocation(streakProg, "aHue"),
        uTime: gl.getUniformLocation(streakProg, "uTime"),
        uResolution: gl.getUniformLocation(streakProg, "uResolution"),
        uMouse: gl.getUniformLocation(streakProg, "uMouse"),
        uWarp: gl.getUniformLocation(streakProg, "uWarp"),
        uWarpFlow: gl.getUniformLocation(streakProg, "uWarpFlow"),
        uIntro: gl.getUniformLocation(streakProg, "uIntro"),
        uLegacy: gl.getUniformLocation(streakProg, "uLegacy"),
      };

      const uPost = {
        aPos: gl.getAttribLocation(postProg, "aPos"),
        uScene: gl.getUniformLocation(postProg, "uScene"),
        uTime: gl.getUniformLocation(postProg, "uTime"),
        uResolution: gl.getUniformLocation(postProg, "uResolution"),
        uWarp: gl.getUniformLocation(postProg, "uWarp"),
        uMouseVel: gl.getUniformLocation(postProg, "uMouseVel"),
        uIsMobile: gl.getUniformLocation(postProg, "uIsMobile"),
        uLegacy: gl.getUniformLocation(postProg, "uLegacy"),
      };

      const startTime = performance.now();
      let prevTime = startTime;
      let smoothWarp = warpRef.current || 0;
      let warpFlow = 0;
      let firstFrameFired = false;

      const renderFrame = (now: number) => {
        if (disposed) return;

        const dt = Math.min(0.05, Math.max(0.001, (now - prevTime) / 1000));
        prevTime = now;
        const elapsed = reducedMotion ? 4.2 : (now - startTime) / 1000;
        const intro = reducedMotion ? 1.0 : Math.min(1.0, elapsed / 1.65);

        const prevX = pointer.x;
        const prevY = pointer.y;
        pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 5.5);
        pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 5.5);
        pointer.vx = (pointer.x - prevX) / dt;
        pointer.vy = (pointer.y - prevY) / dt;

        const targetWarp = reducedMotion ? 0 : Math.max(0, Math.min(1, warpRef.current));
        smoothWarp += (targetWarp - smoothWarp) * Math.min(1, dt * 8.5);
        warpFlow += dt * (0.04 + Math.pow(smoothWarp, 1.35) * 4.2);

        // === PASS 1: NEBULA + WARP TUNNEL ===
        gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
        gl.viewport(0, 0, fboW, fboH);
        gl.disable(gl.BLEND);

        gl.useProgram(nebulaProg);
        gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
        gl.enableVertexAttribArray(uNeb.aPos);
        gl.vertexAttribPointer(uNeb.aPos, 2, gl.FLOAT, false, 0, 0);

        gl.uniform1f(uNeb.uTime, elapsed);
        gl.uniform2f(uNeb.uResolution, fboW, fboH);
        gl.uniform2f(uNeb.uMouse, pointer.x, pointer.y);
        gl.uniform2f(uNeb.uMouseVel, pointer.vx * 0.2, pointer.vy * 0.2);
        gl.uniform1f(uNeb.uWarp, smoothWarp);
        gl.uniform1f(uNeb.uWarpFlow, warpFlow);
        gl.uniform1f(uNeb.uIntro, intro);
        const legacyVal = legacyLook ? 1.0 : 0.0;
        gl.uniform1f(uNeb.uIsMobile, isMobile ? 1.0 : 0.0);
        gl.uniform1f(uNeb.uLegacy, legacyVal);
        gl.drawArrays(gl.TRIANGLES, 0, 6);

        // === PASS 2A: ADDITIVE 3D STREAMING PARTICLES ===
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE);

        gl.useProgram(particleProg);
        gl.bindBuffer(gl.ARRAY_BUFFER, particleBuf);
        const pStride = 5 * 4;
        if (uPart.aSeed >= 0) {
          gl.enableVertexAttribArray(uPart.aSeed);
          gl.vertexAttribPointer(uPart.aSeed, 3, gl.FLOAT, false, pStride, 0);
        }
        if (uPart.aSize >= 0) {
          gl.enableVertexAttribArray(uPart.aSize);
          gl.vertexAttribPointer(uPart.aSize, 1, gl.FLOAT, false, pStride, 3 * 4);
        }
        if (uPart.aHue >= 0) {
          gl.enableVertexAttribArray(uPart.aHue);
          gl.vertexAttribPointer(uPart.aHue, 1, gl.FLOAT, false, pStride, 4 * 4);
        }

        gl.uniform1f(uPart.uTime, elapsed);
        gl.uniform2f(uPart.uResolution, fboW, fboH);
        gl.uniform2f(uPart.uMouse, pointer.x, pointer.y);
        gl.uniform1f(uPart.uWarp, smoothWarp);
        gl.uniform1f(uPart.uWarpFlow, warpFlow);
        gl.uniform1f(uPart.uIntro, intro);
        gl.uniform1f(uPart.uDpr, dpr * fboScale);
        gl.uniform1f(uPart.uLegacy, legacyVal);
        gl.drawArrays(gl.POINTS, 0, particleCount);

        if (uPart.aSeed >= 0) gl.disableVertexAttribArray(uPart.aSeed);
        if (uPart.aSize >= 0) gl.disableVertexAttribArray(uPart.aSize);
        if (uPart.aHue >= 0) gl.disableVertexAttribArray(uPart.aHue);

        // === PASS 2B: ADDITIVE HYPERSPACE LIGHT STREAKS ===
        gl.useProgram(streakProg);
        gl.bindBuffer(gl.ARRAY_BUFFER, streakBuf);
        const sStride = 6 * 4;
        if (uStrk.aSeed >= 0) {
          gl.enableVertexAttribArray(uStrk.aSeed);
          gl.vertexAttribPointer(uStrk.aSeed, 3, gl.FLOAT, false, sStride, 0);
        }
        if (uStrk.aCorner >= 0) {
          gl.enableVertexAttribArray(uStrk.aCorner);
          gl.vertexAttribPointer(uStrk.aCorner, 2, gl.FLOAT, false, sStride, 3 * 4);
        }
        if (uStrk.aHue >= 0) {
          gl.enableVertexAttribArray(uStrk.aHue);
          gl.vertexAttribPointer(uStrk.aHue, 1, gl.FLOAT, false, sStride, 5 * 4);
        }

        gl.uniform1f(uStrk.uTime, elapsed);
        gl.uniform2f(uStrk.uResolution, fboW, fboH);
        gl.uniform2f(uStrk.uMouse, pointer.x, pointer.y);
        gl.uniform1f(uStrk.uWarp, smoothWarp);
        gl.uniform1f(uStrk.uWarpFlow, warpFlow);
        gl.uniform1f(uStrk.uIntro, intro);
        gl.uniform1f(uStrk.uLegacy, legacyVal);
        gl.drawArrays(gl.TRIANGLES, 0, streakCount * 6);

        if (uStrk.aSeed >= 0) gl.disableVertexAttribArray(uStrk.aSeed);
        if (uStrk.aCorner >= 0) gl.disableVertexAttribArray(uStrk.aCorner);
        if (uStrk.aHue >= 0) gl.disableVertexAttribArray(uStrk.aHue);

        // === PASS 3: FULLSCREEN CINEMATIC COMPOSITE ===
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.viewport(0, 0, width, height);
        gl.disable(gl.BLEND);

        gl.useProgram(postProg);
        gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
        gl.enableVertexAttribArray(uPost.aPos);
        gl.vertexAttribPointer(uPost.aPos, 2, gl.FLOAT, false, 0, 0);

        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, sceneTex);
        gl.uniform1i(uPost.uScene, 0);
        gl.uniform1f(uPost.uTime, elapsed);
        gl.uniform2f(uPost.uResolution, fboW, fboH);
        gl.uniform1f(uPost.uWarp, smoothWarp);
        gl.uniform2f(uPost.uMouseVel, pointer.vx * 0.25, pointer.vy * 0.25);
        gl.uniform1f(uPost.uIsMobile, isMobile ? 1.0 : 0.0);
        gl.uniform1f(uPost.uLegacy, legacyVal);
        gl.drawArrays(gl.TRIANGLES, 0, 6);

        if (!firstFrameFired) {
          firstFrameFired = true;
          onReady?.();
        }
      };

      const loop = (now: number) => {
        if (disposed) return;
        if (isVisible && isTabVisible) {
          renderFrame(now);
        } else {
          prevTime = now;
        }
        if (!reducedMotion) {
          rafId = window.requestAnimationFrame(loop);
        }
      };

      renderFrame(performance.now());
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    // Poll KHR_parallel_shader_compile across animation frames so shader compilation never blocks main thread
    const waitForCompile = () => {
      if (disposed) return;
      if (parallelExt) {
        const allDone = entries.every(
          (e) => gl.getProgramParameter(e.program, parallelExt.COMPLETION_STATUS_KHR) === true
        );
        if (!allDone) {
          rafId = window.requestAnimationFrame(waitForCompile);
          return;
        }
      }
      startRenderLoop();
    };

    // Yield one frame after queueing shader compiles before checking completion / drawing first frame
    rafId = window.requestAnimationFrame(waitForCompile);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      gl.deleteBuffer(quadBuf);
      gl.deleteBuffer(particleBuf);
      gl.deleteBuffer(streakBuf);
      gl.deleteTexture(sceneTex);
      gl.deleteFramebuffer(fbo);
      gl.deleteProgram(nebulaProg);
      gl.deleteProgram(particleProg);
      gl.deleteProgram(streakProg);
      gl.deleteProgram(postProg);
    };
  }, [reducedMotion, legacyLook, warpRef, onReady]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="h-full w-full block"
    />
  );
}
