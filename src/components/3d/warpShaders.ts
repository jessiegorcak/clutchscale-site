// Pure GLSL WebGL shaders for ClutchScale Clutch Heat Warp Hero
// Three-pass GPU pipeline:
//   1. Deep plum-ink molten silk ribbons + iridescent heat-shimmer portal + scroll-coupled molten warp tunnel
//   2. 3,800+ 3D streaming GPU ember/prism particles + 420 velocity-aligned ultraviolet-to-ember light needles
//   3. Single-pass cinema optics composite (selective bloom, radial warp blur, chromatic aberration, warm rose-gold flare, ACES tonemap, film grain)
// Supports uLegacy = 1.0 rollback flag (?look=legacy) while defaulting to Clutch Heat (uLegacy = 0.0).

export const QUAD_VERT = /* glsl */ `
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

export const NEBULA_FRAG = /* glsl */ `
  precision highp float;

  varying vec2 vUv;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform vec2 uMouseVel;
  uniform float uWarp;
  uniform float uWarpFlow;
  uniform float uIntro;
  uniform float uIsMobile;
  uniform float uLegacy;

  const float PI = 3.14159265359;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  mat2 rot(float a) {
    float s = sin(a);
    float c = cos(a);
    return mat2(c, -s, s, c);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.52;
    mat2 m = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += amp * noise(p);
      p = m * p * 2.03 + vec2(17.1, 31.7);
      amp *= 0.5;
    }
    return v;
  }

  float polarNoise(float angle, float z, float freqA, float freqZ) {
    vec2 ring = vec2(cos(angle), sin(angle)) * freqA;
    return noise(ring + vec2(z * freqZ, z * freqZ * 0.37));
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    // Focal point sits subtly right on desktop (framing the right panel), centered on mobile, locking dead-center during warp
    vec2 center = mix(vec2(0.60, 0.48), vec2(0.50, 0.42), uIsMobile);
    center = mix(center, vec2(0.50, 0.50), smoothstep(0.04, 0.55, uWarp));

    vec2 p = (vUv - center) * aspect;
    float dist = length(p);

    // Interactive fluid vortex swirl + 3D parallax around mouse/touch
    vec2 mPos = uMouse * 0.46 * aspect;
    vec2 toMouse = p - mPos;
    float mDist = length(toMouse);
    float swirlAmt = exp(-mDist * 2.3) * (0.65 + min(length(uMouseVel), 2.0) * 1.1) * (1.0 - uWarp * 0.6);
    vec2 sp = mPos + rot(swirlAmt * 1.35) * toMouse;
    sp += uMouse * vec2(0.06, 0.045) * (1.0 - uWarp * 0.5);

    // Subtle cinematic bank during warp
    sp = rot(uWarp * 0.24 * sin(uTime * 0.65 + dist * 1.15)) * sp;

    float introEase = smoothstep(0.0, 1.0, uIntro);
    float introScale = mix(2.1, 1.0, introEase);
    vec2 q = sp * introScale;

    float t = uTime * 0.20;

    // === PALETTE SELECTION: CLUTCH HEAT (DEFAULT) vs LEGACY LIME ===
    // Clutch Heat: Deep Plum-Ink #0A060E -> Velvet Plum -> Ultraviolet #7B5CFF -> Hot Magenta #FF2E88 -> Electric Orange #FF5A1F -> Chrome Peach-White #FFF0E6
    vec3 colVoid = mix(vec3(0.039, 0.024, 0.055), vec3(0.016, 0.022, 0.026), uLegacy);
    vec3 colAbyss = mix(vec3(0.125, 0.032, 0.175), vec3(0.008, 0.072, 0.056), uLegacy);
    vec3 colPrimary = mix(vec3(0.482, 0.361, 1.000), vec3(0.055, 0.680, 0.475), uLegacy);   // Ultraviolet #7B5CFF
    vec3 colMid = mix(vec3(1.000, 0.180, 0.533), vec3(0.078, 0.945, 0.788), uLegacy);       // Hot Magenta #FF2E88
    vec3 colPeak = mix(vec3(1.000, 0.353, 0.122), vec3(0.784, 1.000, 0.180), uLegacy);      // Electric Orange #FF5A1F
    vec3 colHot = mix(vec3(1.000, 0.935, 0.900), vec3(0.950, 1.000, 0.860), uLegacy);       // Chrome peach-white crest

    // === LAYER 1: SCULPTURAL MOLTEN RIBBONS + IRIDESCENT HEAT-SHIMMER PORTAL ===
    // Rotate coordinate space diagonally for luxury editorial liquid-light ribbons (distinct from horizontal streaks)
    vec2 dq = rot(mix(-0.52, 0.0, uLegacy)) * q;

    // Thermal heat-shimmer refractive ripple
    float shimmer = sin(dist * 13.0 - uTime * 2.1) * 0.018 * exp(-dist * 1.35) * (1.0 - uLegacy);
    dq += vec2(shimmer, -shimmer * 0.7);

    vec2 w1 = vec2(
      fbm(dq * 1.35 + vec2(t * 0.75, -t * 0.42)),
      fbm(dq * 1.35 + vec2(-t * 0.48, t * 0.68) + vec2(5.2, 1.3))
    );
    vec2 w2 = vec2(
      fbm(dq * 2.05 + w1 * 1.75 + vec2(t * 0.35, t * 0.20)),
      fbm(dq * 2.05 + w1 * 1.75 + vec2(-t * 0.28, -t * 0.42) + vec2(9.1, 4.7))
    );

    float nCloud = fbm(dq * 1.55 + w2 * 1.35);

    // Sculptural sweeping molten S-curve ribbons
    float f1 = 1.0 - abs(sin(dq.y * 2.4 + dq.x * 0.85 + w1.x * 3.8 + w2.y * 2.2 - t * 1.05));
    f1 = pow(clamp(f1, 0.0, 1.0), 6.2);

    float f2 = 1.0 - abs(sin(dq.x * 1.65 - dq.y * 2.1 + w2.x * 4.2 + t * 0.85));
    f2 = pow(clamp(f2, 0.0, 1.0), 7.8);

    float f3 = 1.0 - abs(sin((dq.y * 1.35 - dq.x * 0.65) * 3.2 + w1.y * 4.8 - t * 1.35));
    f3 = pow(clamp(f3, 0.0, 1.0), 11.5);

    // Sculptural tilted heat-shimmer portal ring at rest (distinct Clutch Heat signature!)
    vec2 portalCoord = rot(0.28) * (sp * vec2(1.0, 1.28));
    float pAngle = atan(portalCoord.y, portalCoord.x);
    float pRad = length(portalCoord);
    float pDistort = (w1.x - 0.5) * 0.11 + sin(pAngle * 3.0 + uTime * 0.9) * 0.024;
    float portalRing = exp(-abs(pRad - (0.38 + pDistort)) * 13.5) * (1.0 - uLegacy) * (1.0 - smoothstep(0.06, 0.55, uWarp));
    float portalHalo = exp(-abs(pRad - 0.38) * 3.8) * 0.42 * (1.0 - uLegacy) * (1.0 - smoothstep(0.06, 0.55, uWarp));
    // Angular gradient around portal: electric orange -> hot magenta -> ultraviolet
    float arcGrad = 0.5 + 0.5 * sin(pAngle + uTime * 0.38);
    vec3 portalColor = mix(mix(colPrimary, colMid, smoothstep(0.0, 0.55, arcGrad)), colPeak, smoothstep(0.45, 1.0, arcGrad));

    float softVeil = pow(clamp(1.0 - abs(dq.y * 1.25 + (w1.x - 0.5) * 0.80), 0.0, 1.0), 2.2);
    float radialEnv = exp(-dist * 0.98);

    vec3 col = colVoid;
    // Deep velvet plum-violet mist
    col += colAbyss * (0.26 + 0.72 * nCloud) * radialEnv * (0.55 + 0.45 * softVeil);
    // Molten liquid-light ribbons
    col += colPrimary * f1 * (0.45 + 0.75 * softVeil) * 0.85;
    col += colMid * f2 * (0.45 + 0.65 * radialEnv) * 0.82;
    col += colPeak * f3 * (0.68 + 0.85 * softVeil) * 1.38;
    // Iridescent heat-shimmer portal ring & soft atmospheric bloom
    col += portalColor * portalHalo * 0.40;
    col += mix(portalColor, colPeak, 0.35) * portalRing * 0.88;

    // Chrome white-peach specular highlights where molten ribbons cross
    float crest = pow(f1 * f2, 0.85) * 1.35 + pow(f2 * f3, 0.75) * 1.75;
    col += mix(colPeak, colHot, 0.55) * crest * 0.52;

    // Intro energy bloom
    float introFlash = sin(clamp(uIntro, 0.0, 1.0) * PI) * 0.70;
    col += mix(colMid, colPeak, 0.5) * exp(-dist * 4.2) * (0.12 + introFlash * 0.85);

    // === LAYER 2: SCROLL-DRIVEN MOLTEN HYPERSPACE PORTAL ===
    float warpOn = smoothstep(0.02, 0.82, uWarp);
    if (warpOn > 0.001) {
      float angle = atan(sp.y, sp.x);
      float rad = max(length(sp), 0.012);
      float z1 = 0.52 / (rad + 0.038) - uWarpFlow * 5.2;
      float z2 = 0.82 / (rad + 0.055) - uWarpFlow * 8.4;

      float twist1 = angle + 0.38 * sin(z1 * 0.28 + uTime * 0.42) + uWarp * 0.38;
      float twist2 = angle - 0.30 * cos(z2 * 0.22 - uTime * 0.32) - uWarp * 0.26;

      float cloud1 = polarNoise(twist1, z1, 3.2, 0.28);
      float cloud2 = polarNoise(twist2, z2, 6.8, 0.42);
      float cloud3 = polarNoise(twist1 + cloud1 * 0.8, z1 * 1.4, 11.5, 0.55);

      float plasmaWall = pow(clamp(cloud1 * 0.55 + cloud2 * 0.55, 0.0, 1.0), 3.4);
      float fineFilaments = pow(clamp(cloud2 * 0.45 + cloud3 * 0.65, 0.0, 1.0), 5.6);

      float eyeVoid = smoothstep(0.03, 0.28, rad);
      float outerWall = smoothstep(1.65, 0.22, rad);
      float horizonRim = exp(-abs(rad - mix(0.16, 0.28, uWarp)) * 11.0);

      float pulseRing = pow(0.5 + 0.5 * sin(z1 * 2.4 - uWarpFlow * 7.5), 14.0);
      pulseRing *= smoothstep(0.08, 0.26, rad) * smoothstep(1.2, 0.28, rad);

      vec3 tunnel = colVoid;
      tunnel += colAbyss * (0.65 + 1.25 * cloud1) * outerWall;
      tunnel += colPrimary * plasmaWall * 1.30 * eyeVoid * outerWall;
      tunnel += colMid * fineFilaments * 1.75 * eyeVoid;
      tunnel += colPeak * pow(fineFilaments, 1.45) * 2.05 * eyeVoid;
      tunnel += mix(colMid, colPeak, 0.58) * pulseRing * 1.15;
      tunnel += mix(colPeak, colHot, 0.55) * horizonRim * (0.48 + uWarp * 0.55);

      col = mix(col, col * 0.24 + tunnel * 1.05, warpOn);
    }

    // === BREAKTHROUGH SINGULARITY ===
    float burstProgress = smoothstep(0.72, 0.98, uWarp);
    float shockwave = exp(-abs(dist - burstProgress * 1.55) * 10.5) * smoothstep(0.70, 0.84, uWarp) * (1.0 - smoothstep(0.88, 1.0, uWarp));
    float coreFlash = exp(-dist * 3.2) * smoothstep(0.72, 0.86, uWarp) * (1.0 - smoothstep(0.86, 0.99, uWarp));
    col += mix(colMid, colPeak, 0.6) * shockwave * 1.35;
    col += mix(colPeak, colHot, 0.65) * coreFlash * 0.85;

    // Clean dissolve to deep ink #0A060E as we burst into the Metrics strip
    float exitFade = 1.0 - smoothstep(0.85, 1.0, uWarp);
    col = mix(colVoid, col, exitFade * smoothstep(0.0, 0.22, uIntro));

    gl_FragColor = vec4(col, 1.0);
  }
`;

export const PARTICLE_VERT = /* glsl */ `
  precision highp float;

  attribute vec3 aSeed;
  attribute float aSize;
  attribute float aHue;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uWarp;
  uniform float uWarpFlow;
  uniform float uIntro;
  uniform float uDpr;

  varying float vAlpha;
  varying float vHue;
  varying float vWarp;

  void main() {
    float aspect = uResolution.x / max(uResolution.y, 1.0);

    float speed = 0.075 + aHue * 0.05;
    float zNorm = fract(aSeed.z + uTime * speed + uWarpFlow * 0.68);
    float z = mix(-28.0, -0.4, zNorm);

    float angle = aSeed.x + uTime * (0.032 + aHue * 0.025) * (1.0 - uWarp * 0.45) + uWarp * 0.25;
    float baseR = 0.85 + pow(aSeed.y, 0.72) * 12.0;
    float r = baseR * mix(1.0, 0.82 + 0.38 * zNorm, uWarp);

    vec3 pos = vec3(cos(angle) * r, sin(angle) * r * 0.80, z);
    pos.x -= uMouse.x * (1.1 + zNorm * 1.5) * (1.0 - uWarp * 0.65);
    pos.y -= uMouse.y * (0.85 + zNorm * 1.1) * (1.0 - uWarp * 0.65);

    float fovScale = mix(1.90, 0.88, smoothstep(0.0, 1.0, uWarp));
    float invZ = fovScale / max(-pos.z, 0.25);

    vec2 clip = vec2(pos.x * invZ / aspect, pos.y * invZ);

    float isDesk = step(1.1, aspect);
    vec2 centerOffset = vec2(0.18 * isDesk, 0.0) * (1.0 - smoothstep(0.04, 0.55, uWarp));
    clip += centerOffset;

    gl_Position = vec4(clip, 0.0, 1.0);

    float depthFade = smoothstep(0.0, 0.18, zNorm) * smoothstep(1.0, 0.88, zNorm);
    float exitFade = 1.0 - smoothstep(0.85, 1.0, uWarp);
    float introFade = smoothstep(0.05, 0.65, uIntro);

    float twinkle = 0.65 + 0.35 * sin(uTime * 2.6 + aSeed.x * 23.0);
    vAlpha = depthFade * exitFade * introFade * twinkle * mix(0.80, 1.15, uWarp);
    vHue = aHue;
    vWarp = uWarp;

    float pxSize = aSize * (0.8 + zNorm * 2.5) * uDpr * mix(1.0, 1.25, uWarp);
    gl_PointSize = clamp(pxSize, 1.2, 11.5);
  }
`;

export const PARTICLE_FRAG = /* glsl */ `
  precision highp float;

  varying float vAlpha;
  varying float vHue;
  varying float vWarp;

  uniform float uLegacy;

  void main() {
    vec2 c = gl_PointCoord - vec2(0.5);
    float d = length(c);
    if (d > 0.5) discard;

    float core = exp(-d * d * 28.0);
    float halo = smoothstep(0.5, 0.0, d) * 0.42;

    vec3 colA = mix(vec3(0.482, 0.361, 1.000), vec3(0.063, 0.725, 0.506), uLegacy); // Ultraviolet
    vec3 colB = mix(vec3(1.000, 0.180, 0.533), vec3(0.078, 0.945, 0.788), uLegacy); // Hot Magenta
    vec3 colC = mix(vec3(1.000, 0.353, 0.122), vec3(0.784, 1.000, 0.180), uLegacy); // Electric Orange
    vec3 colHot = mix(vec3(1.00, 0.94, 0.91), vec3(0.96, 1.0, 0.92), uLegacy);

    vec3 baseCol = mix(colB, colC, smoothstep(0.35, 0.88, vHue));
    baseCol = mix(colA, baseCol, smoothstep(0.05, 0.45, vHue));
    vec3 col = mix(baseCol, colHot, core * (0.58 + vWarp * 0.35));

    gl_FragColor = vec4(col * (core * 1.4 + halo), (core + halo) * vAlpha);
  }
`;

export const STREAK_VERT = /* glsl */ `
  precision highp float;

  attribute vec3 aSeed;
  attribute vec2 aCorner;
  attribute float aHue;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uWarp;
  uniform float uWarpFlow;
  uniform float uIntro;

  varying vec2 vUv;
  varying float vAlpha;
  varying float vHue;

  vec2 project3D(vec3 p, float aspect, float fovScale, vec2 centerOffset) {
    float invZ = fovScale / max(-p.z, 0.20);
    return vec2(p.x * invZ / aspect, p.y * invZ) + centerOffset;
  }

  void main() {
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    float speed = 0.14 + aHue * 0.10;
    float zNorm = fract(aSeed.z + uTime * speed + uWarpFlow * 1.15);
    float zHead = mix(-26.0, -0.45, zNorm);

    float streakLen = mix(0.38, 8.8, pow(uWarp, 1.05)) * (0.6 + aHue * 0.85);
    float zTail = zHead - streakLen;

    float angle = aSeed.x + uTime * 0.025 * (1.0 - uWarp * 0.6);
    float r = 0.95 + pow(aSeed.y, 0.78) * 11.2;

    vec2 xy = vec2(cos(angle) * r, sin(angle) * r * 0.82);
    xy -= uMouse * vec2(1.3, 0.95) * (1.0 - uWarp * 0.7);

    float fovScale = mix(1.90, 0.88, uWarp);
    float isDesk = step(1.1, aspect);
    vec2 centerOffset = vec2(0.18 * isDesk, 0.0) * (1.0 - smoothstep(0.04, 0.55, uWarp));

    vec2 headClip = project3D(vec3(xy, zHead), aspect, fovScale, centerOffset);
    vec2 tailClip = project3D(vec3(xy, zTail), aspect, fovScale, centerOffset);

    vec2 dir = headClip - tailClip;
    float len = length(dir);
    vec2 dirNorm = len > 0.0001 ? dir / len : vec2(0.0, 1.0);
    vec2 perp = vec2(-dirNorm.y / aspect, dirNorm.x);

    float width = mix(0.0018, 0.0052, uWarp) * (0.5 + zNorm * 0.95);
    vec2 basePt = mix(tailClip, headClip, aCorner.x);
    vec2 finalPos = basePt + perp * aCorner.y * width * (0.25 + 0.75 * aCorner.x);

    gl_Position = vec4(finalPos, 0.0, 1.0);

    vUv = vec2(aCorner.x, aCorner.y * 0.5 + 0.5);
    float depthFade = smoothstep(0.0, 0.14, zNorm) * smoothstep(1.0, 0.90, zNorm);
    float exitFade = 1.0 - smoothstep(0.85, 1.0, uWarp);
    float introFade = smoothstep(0.1, 0.7, uIntro);
    vAlpha = depthFade * exitFade * introFade * mix(0.28, 1.25, smoothstep(0.02, 0.65, uWarp));
    vHue = aHue;
  }
`;

export const STREAK_FRAG = /* glsl */ `
  precision highp float;

  varying vec2 vUv;
  varying float vAlpha;
  varying float vHue;

  uniform float uLegacy;

  void main() {
    float across = 1.0 - abs(vUv.y - 0.5) * 2.0;
    across = pow(clamp(across, 0.0, 1.0), 2.8);
    float along = pow(clamp(vUv.x, 0.0, 1.0), 1.8) * smoothstep(1.0, 0.93, vUv.x);

    vec3 colA = mix(vec3(0.482, 0.361, 1.000), vec3(0.078, 0.945, 0.788), uLegacy);
    vec3 colB = mix(vec3(1.000, 0.180, 0.533), vec3(0.784, 1.000, 0.180), uLegacy);
    vec3 colC = mix(vec3(1.000, 0.353, 0.122), vec3(0.784, 1.000, 0.180), uLegacy);
    vec3 colHot = mix(vec3(1.00, 0.94, 0.91), vec3(0.97, 1.0, 0.93), uLegacy);

    vec3 col = mix(mix(colA, colB, smoothstep(0.0, 0.55, vHue)), colC, smoothstep(0.45, 1.0, vHue));
    col = mix(col, colHot, pow(vUv.x, 2.5) * 0.82);

    float a = across * along * vAlpha;
    gl_FragColor = vec4(col * 1.45 * a, a);
  }
`;

export const POST_FRAG = /* glsl */ `
  precision highp float;

  varying vec2 vUv;

  uniform sampler2D uScene;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform float uWarp;
  uniform vec2 uMouseVel;
  uniform float uIsMobile;
  uniform float uLegacy;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  vec3 aces(vec3 x) {
    const float a = 2.51;
    const float b = 0.03;
    const float c = 2.43;
    const float d = 0.59;
    const float e = 0.14;
    return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
  }

  void main() {
    vec2 center = mix(vec2(0.60, 0.48), vec2(0.50, 0.42), uIsMobile);
    center = mix(center, vec2(0.50, 0.50), smoothstep(0.04, 0.55, uWarp));

    vec2 toCenter = vUv - center;
    float dist = length(toCenter);

    // 1. Cinema lens radial chromatic aberration
    float caAmt = (0.0022 + uWarp * 0.016 + min(length(uMouseVel), 0.5) * 0.004) * dist;
    vec2 caDir = toCenter * caAmt;

    vec3 col;
    col.r = texture2D(uScene, clamp(vUv + caDir * 1.25, 0.001, 0.999)).r;
    col.g = texture2D(uScene, vUv).g;
    col.b = texture2D(uScene, clamp(vUv - caDir * 1.25, 0.001, 0.999)).b;

    // 2. Directional radial warp blur
    if (uWarp > 0.03) {
      vec3 blurAccum = vec3(0.0);
      float blurStrength = uWarp * 0.075 * smoothstep(0.05, 0.85, dist);
      for (int i = 1; i <= 6; i++) {
        float fi = float(i) / 6.0;
        vec2 sampleUv = clamp(vUv - toCenter * blurStrength * fi, 0.001, 0.999);
        blurAccum += texture2D(uScene, sampleUv).rgb * (1.0 - fi * 0.42);
      }
      blurAccum /= 4.75;
      col = mix(col, max(col, blurAccum * 1.15), smoothstep(0.03, 0.65, uWarp) * 0.72);
    }

    // 3. Selective soft cinema bloom
    vec2 texel = 1.0 / max(uResolution, vec2(1.0));
    vec3 bloom = vec3(0.0);
    float bRad = mix(5.0, 8.5, uWarp);
    bloom += texture2D(uScene, clamp(vUv + vec2( bRad,  0.0) * texel, 0.001, 0.999)).rgb;
    bloom += texture2D(uScene, clamp(vUv + vec2(-bRad,  0.0) * texel, 0.001, 0.999)).rgb;
    bloom += texture2D(uScene, clamp(vUv + vec2( 0.0,  bRad) * texel, 0.001, 0.999)).rgb;
    bloom += texture2D(uScene, clamp(vUv + vec2( 0.0, -bRad) * texel, 0.001, 0.999)).rgb;
    float dRad = bRad * 0.707;
    bloom += texture2D(uScene, clamp(vUv + vec2( dRad,  dRad) * texel, 0.001, 0.999)).rgb;
    bloom += texture2D(uScene, clamp(vUv + vec2(-dRad,  dRad) * texel, 0.001, 0.999)).rgb;
    bloom += texture2D(uScene, clamp(vUv + vec2( dRad, -dRad) * texel, 0.001, 0.999)).rgb;
    bloom += texture2D(uScene, clamp(vUv + vec2(-dRad, -dRad) * texel, 0.001, 0.999)).rgb;
    bloom *= 0.125;
    vec3 brightBloom = max(bloom - vec3(0.42), vec3(0.0));
    col += brightBloom * mix(0.42, 0.85, uWarp);

    // 4. Warm rose-gold / magenta anamorphic lens flare (replaces cyan-green flare)
    float flareY = exp(-abs(vUv.y - center.y) * 34.0);
    float flareX = exp(-abs(vUv.x - center.x) * 2.2);
    vec3 flareCol = mix(vec3(1.0, 0.28, 0.56), vec3(0.10, 0.95, 0.76), uLegacy);
    col += flareCol * flareY * flareX * (0.048 + uWarp * 0.18) * (1.0 - smoothstep(0.85, 1.0, uWarp));

    // 5. ACES Filmic tone mapping
    col = aces(col * 1.06);

    // 6. Calibrated deep plum-ink readability vignette
    float vig = 1.0 - smoothstep(0.30, 1.15, dist * 1.05);
    col *= mix(0.58, 1.0, vig);

    // Left text-column protective ink veil on desktop at rest; dissolves cleanly on warp
    float leftVeil = (1.0 - smoothstep(0.04, 0.56, vUv.x)) * (1.0 - uIsMobile) * (1.0 - smoothstep(0.04, 0.40, uWarp));
    col *= mix(1.0, 0.36, leftVeil);

    // Mobile upper-copy readability cushion at rest
    float mobileVeil = (1.0 - smoothstep(0.15, 0.75, 1.0 - vUv.y)) * uIsMobile * (1.0 - smoothstep(0.05, 0.45, uWarp));
    col *= mix(1.0, 0.38, mobileVeil);

    // Seamless bottom transition to deep ink #0A060E (or obsidian #050708 in legacy mode)
    vec3 bottomInk = mix(vec3(0.039, 0.024, 0.055), vec3(0.019, 0.027, 0.031), uLegacy);
    float bottomBlend = smoothstep(0.0, 0.14, vUv.y);
    col = mix(bottomInk, col, bottomBlend);

    // 7. Subtle 35mm editorial film grain
    float grain = (hash12(gl_FragCoord.xy + fract(uTime) * 173.0) - 0.5) * 0.032;
    col = clamp(col + grain, 0.0, 1.0);

    gl_FragColor = vec4(col, 1.0);
  }
`;
