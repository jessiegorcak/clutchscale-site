// Pure GLSL WebGL shaders for ClutchScale Warp Hero (V2 — Cinema VFX / Lusion Art Direction)
// Three-pass GPU pipeline:
//   1. Deep obsidian volumetric aurora/nebula filaments + organic multi-depth hyperspace warp tunnel
//   2. 3,800+ 3D streaming GPU stars/particles + 420 razor-sharp velocity-aligned hyperspace light needles
//   3. Single-pass cinema optics composite (selective bloom, radial warp blur, chromatic aberration, anamorphic flare, ACES tonemap, film grain)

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

  // Seamless polar noise (no seam at angle = +/- PI)
  float polarNoise(float angle, float z, float freqA, float freqZ) {
    vec2 ring = vec2(cos(angle), sin(angle)) * freqA;
    return noise(ring + vec2(z * freqZ, z * freqZ * 0.37));
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    // Focal point sits subtly right on desktop, centered on mobile, locking to dead-center during warp
    vec2 center = mix(vec2(0.58, 0.48), vec2(0.50, 0.44), uIsMobile);
    center = mix(center, vec2(0.50, 0.50), smoothstep(0.04, 0.55, uWarp));

    vec2 p = (vUv - center) * aspect;
    float dist = length(p);

    // Interactive fluid vortex swirl + 3D parallax around mouse/touch
    vec2 mPos = uMouse * 0.48 * aspect;
    vec2 toMouse = p - mPos;
    float mDist = length(toMouse);
    float swirlAmt = exp(-mDist * 2.4) * (0.65 + min(length(uMouseVel), 2.0) * 1.1) * (1.0 - uWarp * 0.6);
    vec2 sp = mPos + rot(swirlAmt * 1.35) * toMouse;
    sp += uMouse * vec2(0.065, 0.045) * (1.0 - uWarp * 0.5);

    // Subtle Star Trek warp bank
    sp = rot(uWarp * 0.22 * sin(uTime * 0.7 + dist * 1.2)) * sp;

    // Intro gather sequence: energy condenses then unfurls into full volumetric silk ribbons
    float introEase = smoothstep(0.0, 1.0, uIntro);
    float introScale = mix(2.3, 1.0, introEase);
    vec2 q = sp * introScale;

    float t = uTime * 0.22;

    // === LAYER 1: DEEP OBSIDIAN VOLUMETRIC AURORA SILK RIBBONS ===
    vec2 w1 = vec2(
      fbm(q * 1.45 + vec2(t * 0.85, -t * 0.45)),
      fbm(q * 1.45 + vec2(-t * 0.55, t * 0.75) + vec2(5.2, 1.3))
    );
    vec2 w2 = vec2(
      fbm(q * 2.15 + w1 * 1.85 + vec2(t * 0.4, t * 0.22)),
      fbm(q * 2.15 + w1 * 1.85 + vec2(-t * 0.3, -t * 0.48) + vec2(9.1, 4.7))
    );

    float nCloud = fbm(q * 1.7 + w2 * 1.4);

    // High-contrast, razor-refined folding plasma filaments (not thick blobby noise!)
    float f1 = 1.0 - abs(sin(q.y * 2.9 + w1.x * 4.2 + w2.y * 2.4 - t * 1.25));
    f1 = pow(clamp(f1, 0.0, 1.0), 7.5);

    float f2 = 1.0 - abs(sin(q.x * 1.5 - q.y * 2.6 + w2.x * 4.6 + t * 0.95));
    f2 = pow(clamp(f2, 0.0, 1.0), 9.0);

    float f3 = 1.0 - abs(sin((q.y * 1.15 + q.x * 0.32) * 3.8 + w1.y * 5.2 - t * 1.65));
    f3 = pow(clamp(f3, 0.0, 1.0), 13.0);

    // Soft atmospheric volume envelope behind the sharp filaments
    float softVeil = pow(clamp(1.0 - abs(q.y * 1.35 + (w1.x - 0.5) * 0.85), 0.0, 1.0), 2.4);
    float radialEnv = exp(-dist * 1.05);

    // Calibrated ClutchScale obsidian-emerald-teal-lime cinema palette
    vec3 colVoid    = vec3(0.016, 0.022, 0.026); // Deep obsidian #050708
    vec3 colAbyss   = vec3(0.008, 0.072, 0.056); // Velvet emerald depth
    vec3 colEmerald = vec3(0.055, 0.680, 0.475); // #10B981
    vec3 colTeal    = vec3(0.078, 0.945, 0.788); // #14F1C9
    vec3 colLime    = vec3(0.784, 1.000, 0.180); // #C8FF2E
    vec3 colHot     = vec3(0.950, 1.000, 0.860); // White-hot filament core

    vec3 col = colVoid;
    // Deep volumetric mist
    col += colAbyss * (0.28 + 0.85 * nCloud) * radialEnv * (0.55 + 0.65 * softVeil);
    // Razor-sharp volumetric silk ribbons
    col += colEmerald * f1 * (0.45 + 0.85 * softVeil) * 0.95;
    col += colTeal * f2 * (0.50 + 0.75 * radialEnv) * 1.10;
    col += colLime * f3 * (0.60 + 0.80 * softVeil) * 1.35;
    // White-hot specular energy where filaments fold & cross
    float crest = pow(f1 * f2, 0.85) * 1.4 + pow(f2 * f3, 0.75) * 1.8;
    col += colHot * crest * 0.85;

    // Intro energy core bloom
    float introFlash = sin(clamp(uIntro, 0.0, 1.0) * PI) * 0.75;
    col += mix(colTeal, colLime, 0.5) * exp(-dist * 4.5) * (0.14 + introFlash * 0.95);

    // === LAYER 2: ORGANIC MULTI-DEPTH STAR TREK HYPERSPACE TUNNEL ===
    float warpOn = smoothstep(0.02, 0.82, uWarp);
    if (warpOn > 0.001) {
      float angle = atan(sp.y, sp.x);
      float rad = max(length(sp), 0.012);
      // True perspective tunnel depth rushing toward viewer
      float z1 = 0.52 / (rad + 0.038) - uWarpFlow * 5.4;
      float z2 = 0.82 / (rad + 0.055) - uWarpFlow * 8.6;

      // Subtle spiral shear so tunnel feels alive and 3D (not a flat pinwheel!)
      float twist1 = angle + 0.35 * sin(z1 * 0.28 + uTime * 0.4) + uWarp * 0.35;
      float twist2 = angle - 0.28 * cos(z2 * 0.22 - uTime * 0.3) - uWarp * 0.25;

      // Organic anisotropic plasma clouds streaking along tunnel walls
      float cloud1 = polarNoise(twist1, z1, 3.2, 0.28);
      float cloud2 = polarNoise(twist2, z2, 6.8, 0.42);
      float cloud3 = polarNoise(twist1 + cloud1 * 0.8, z1 * 1.4, 11.5, 0.55);

      float plasmaWall = pow(clamp(cloud1 * 0.55 + cloud2 * 0.55, 0.0, 1.0), 3.6);
      float fineFilaments = pow(clamp(cloud2 * 0.45 + cloud3 * 0.65, 0.0, 1.0), 5.8);

      // Deep dark cosmic singularity eye at center (keeps depth immense instead of whiteout!)
      float eyeVoid = smoothstep(0.03, 0.28, rad);
      float outerWall = smoothstep(1.65, 0.22, rad);
      float horizonRim = exp(-abs(rad - mix(0.16, 0.28, uWarp)) * 11.0);

      // Expanding warp pulse rings
      float pulseRing = pow(0.5 + 0.5 * sin(z1 * 2.4 - uWarpFlow * 7.5), 14.0);
      pulseRing *= smoothstep(0.08, 0.26, rad) * smoothstep(1.2, 0.28, rad);

      vec3 tunnel = colVoid;
      tunnel += colAbyss * (0.6 + 1.2 * cloud1) * outerWall;
      tunnel += colEmerald * plasmaWall * 1.25 * eyeVoid * outerWall;
      tunnel += colTeal * fineFilaments * 1.75 * eyeVoid;
      tunnel += colLime * pow(fineFilaments, 1.45) * 2.1 * eyeVoid;
      tunnel += mix(colTeal, colLime, 0.6) * pulseRing * 1.1;
      // Glowing singularity event-horizon rim
      tunnel += mix(colTeal, colHot, 0.55) * horizonRim * (0.45 + uWarp * 0.55);

      // Smooth cinematic transition from aurora ribbons into hyperspace tunnel
      col = mix(col, col * 0.25 + tunnel * 1.05, warpOn);
    }

    // === CONTROLLED BREAKTHROUGH SINGULARITY ("and then it goes through") ===
    float burstProgress = smoothstep(0.72, 0.98, uWarp);
    float shockwave = exp(-abs(dist - burstProgress * 1.55) * 10.5) * smoothstep(0.70, 0.84, uWarp) * (1.0 - smoothstep(0.88, 1.0, uWarp));
    float coreFlash = exp(-dist * 3.2) * smoothstep(0.72, 0.86, uWarp) * (1.0 - smoothstep(0.86, 0.99, uWarp));
    col += mix(colTeal, colLime, 0.65) * shockwave * 1.35;
    col += mix(colLime, colHot, 0.65) * coreFlash * 0.85;

    // Clean dissolve to #050708 obsidian as we burst through into the Metrics strip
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

    float speed = 0.08 + aHue * 0.05;
    float zNorm = fract(aSeed.z + uTime * speed + uWarpFlow * 0.68);
    float z = mix(-28.0, -0.4, zNorm);

    float angle = aSeed.x + uTime * (0.035 + aHue * 0.025) * (1.0 - uWarp * 0.45) + uWarp * 0.25;
    float baseR = 0.85 + pow(aSeed.y, 0.72) * 12.0;
    float r = baseR * mix(1.0, 0.82 + 0.38 * zNorm, uWarp);

    vec3 pos = vec3(cos(angle) * r, sin(angle) * r * 0.80, z);
    pos.x -= uMouse.x * (1.1 + zNorm * 1.5) * (1.0 - uWarp * 0.65);
    pos.y -= uMouse.y * (0.85 + zNorm * 1.1) * (1.0 - uWarp * 0.65);

    // Dynamic FOV punch: 50 deg -> 94 deg during warp
    float fovScale = mix(1.90, 0.88, smoothstep(0.0, 1.0, uWarp));
    float invZ = fovScale / max(-pos.z, 0.25);

    vec2 clip = vec2(pos.x * invZ / aspect, pos.y * invZ);

    float isDesk = step(1.1, aspect);
    vec2 centerOffset = vec2(0.16 * isDesk, 0.0) * (1.0 - smoothstep(0.04, 0.55, uWarp));
    clip += centerOffset;

    gl_Position = vec4(clip, 0.0, 1.0);

    float depthFade = smoothstep(0.0, 0.18, zNorm) * smoothstep(1.0, 0.88, zNorm);
    float exitFade = 1.0 - smoothstep(0.85, 1.0, uWarp);
    float introFade = smoothstep(0.05, 0.65, uIntro);

    float twinkle = 0.65 + 0.35 * sin(uTime * 2.6 + aSeed.x * 23.0);
    vAlpha = depthFade * exitFade * introFade * twinkle * mix(0.82, 1.15, uWarp);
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

  void main() {
    vec2 c = gl_PointCoord - vec2(0.5);
    float d = length(c);
    if (d > 0.5) discard;

    float core = exp(-d * d * 28.0);
    float halo = smoothstep(0.5, 0.0, d) * 0.42;

    vec3 colEmerald = vec3(0.063, 0.725, 0.506);
    vec3 colTeal    = vec3(0.078, 0.945, 0.788);
    vec3 colLime    = vec3(0.784, 1.000, 0.180);
    vec3 colHot     = vec3(0.96, 1.0, 0.92);

    vec3 baseCol = mix(colTeal, colLime, smoothstep(0.3, 0.85, vHue));
    baseCol = mix(colEmerald, baseCol, 0.80);
    vec3 col = mix(baseCol, colHot, core * (0.60 + vWarp * 0.35));

    gl_FragColor = vec4(col * (core * 1.4 + halo), (core + halo) * vAlpha);
  }
`;

// Razor-sharp velocity-aligned 3D Star Trek hyperspace light needles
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

    // Subtle cosmic dust streaks at rest -> blazing light-speed needles during warp!
    float streakLen = mix(0.45, 8.8, pow(uWarp, 1.05)) * (0.6 + aHue * 0.85);
    float zTail = zHead - streakLen;

    float angle = aSeed.x + uTime * 0.025 * (1.0 - uWarp * 0.6);
    float r = 0.95 + pow(aSeed.y, 0.78) * 11.2;

    vec2 xy = vec2(cos(angle) * r, sin(angle) * r * 0.82);
    xy -= uMouse * vec2(1.3, 0.95) * (1.0 - uWarp * 0.7);

    float fovScale = mix(1.90, 0.88, uWarp);
    float isDesk = step(1.1, aspect);
    vec2 centerOffset = vec2(0.16 * isDesk, 0.0) * (1.0 - smoothstep(0.04, 0.55, uWarp));

    vec2 headClip = project3D(vec3(xy, zHead), aspect, fovScale, centerOffset);
    vec2 tailClip = project3D(vec3(xy, zTail), aspect, fovScale, centerOffset);

    vec2 dir = headClip - tailClip;
    float len = length(dir);
    vec2 dirNorm = len > 0.0001 ? dir / len : vec2(0.0, 1.0);
    vec2 perp = vec2(-dirNorm.y / aspect, dirNorm.x);

    // Razor-crisp optical needles (narrower and sharper than blobs)
    float width = mix(0.0020, 0.0052, uWarp) * (0.5 + zNorm * 0.95);
    vec2 basePt = mix(tailClip, headClip, aCorner.x);
    vec2 finalPos = basePt + perp * aCorner.y * width * (0.25 + 0.75 * aCorner.x);

    gl_Position = vec4(finalPos, 0.0, 1.0);

    vUv = vec2(aCorner.x, aCorner.y * 0.5 + 0.5);
    float depthFade = smoothstep(0.0, 0.14, zNorm) * smoothstep(1.0, 0.90, zNorm);
    float exitFade = 1.0 - smoothstep(0.85, 1.0, uWarp);
    float introFade = smoothstep(0.1, 0.7, uIntro);
    vAlpha = depthFade * exitFade * introFade * mix(0.32, 1.25, smoothstep(0.02, 0.65, uWarp));
    vHue = aHue;
  }
`;

export const STREAK_FRAG = /* glsl */ `
  precision highp float;

  varying vec2 vUv;
  varying float vAlpha;
  varying float vHue;

  void main() {
    float across = 1.0 - abs(vUv.y - 0.5) * 2.0;
    across = pow(clamp(across, 0.0, 1.0), 2.8);
    float along = pow(clamp(vUv.x, 0.0, 1.0), 1.8) * smoothstep(1.0, 0.93, vUv.x);

    vec3 colTeal = vec3(0.078, 0.945, 0.788);
    vec3 colLime = vec3(0.784, 1.000, 0.180);
    vec3 colHot  = vec3(0.97, 1.0, 0.93);

    vec3 col = mix(colTeal, colLime, vHue);
    col = mix(col, colHot, pow(vUv.x, 2.5) * 0.85);

    float a = across * along * vAlpha;
    gl_FragColor = vec4(col * 1.5 * a, a);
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
    vec2 center = mix(vec2(0.58, 0.48), vec2(0.50, 0.44), uIsMobile);
    center = mix(center, vec2(0.50, 0.50), smoothstep(0.04, 0.55, uWarp));

    vec2 toCenter = vUv - center;
    float dist = length(toCenter);

    // 1. Cinema lens radial chromatic aberration
    float caAmt = (0.0020 + uWarp * 0.016 + min(length(uMouseVel), 0.5) * 0.004) * dist;
    vec2 caDir = toCenter * caAmt;

    vec3 col;
    col.r = texture2D(uScene, clamp(vUv + caDir * 1.2, 0.001, 0.999)).r;
    col.g = texture2D(uScene, vUv).g;
    col.b = texture2D(uScene, clamp(vUv - caDir * 1.2, 0.001, 0.999)).b;

    // 2. Directional radial warp blur (6-tap kinetic pull toward vanishing point)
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

    // 3. Selective soft cinema bloom around bright plasma cores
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
    vec3 brightBloom = max(bloom - vec3(0.35), vec3(0.0));
    col += brightBloom * mix(0.65, 1.05, uWarp);

    // 4. Delicate anamorphic horizontal lens flare
    float flareY = exp(-abs(vUv.y - center.y) * 34.0);
    float flareX = exp(-abs(vUv.x - center.x) * 2.2);
    col += vec3(0.10, 0.95, 0.76) * flareY * flareX * (0.045 + uWarp * 0.18) * (1.0 - smoothstep(0.85, 1.0, uWarp));

    // 5. ACES Filmic tone mapping
    col = aces(col * 1.05);

    // 6. Calibrated obsidian readability vignette (keeps headline, body, & CTAs 100% crisp)
    float vig = 1.0 - smoothstep(0.30, 1.15, dist * 1.05);
    col *= mix(0.58, 1.0, vig);

    // Left text-column protective dark veil on desktop at rest; dissolves smoothly as warp engages
    float leftVeil = (1.0 - smoothstep(0.04, 0.56, vUv.x)) * (1.0 - uIsMobile) * (1.0 - smoothstep(0.04, 0.40, uWarp));
    col *= mix(1.0, 0.48, leftVeil);

    // Mobile upper-copy readability cushion at rest so headline & body copy pop cleanly
    float mobileVeil = (1.0 - smoothstep(0.15, 0.75, 1.0 - vUv.y)) * uIsMobile * (1.0 - smoothstep(0.05, 0.45, uWarp));
    col *= mix(1.0, 0.56, mobileVeil);

    // Seamless bottom transition to obsidian #050708
    float bottomBlend = smoothstep(0.0, 0.14, vUv.y);
    col = mix(vec3(0.019, 0.027, 0.031), col, bottomBlend);

    // 7. Subtle 35mm film grain (prevents dark banding)
    float grain = (hash12(gl_FragCoord.xy + fract(uTime) * 173.0) - 0.5) * 0.028;
    col = clamp(col + grain, 0.0, 1.0);

    gl_FragColor = vec4(col, 1.0);
  }
`;
