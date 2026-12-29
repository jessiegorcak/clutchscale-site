import * as THREE from "three";

export function makeColor(hex: string): THREE.Color {
  return new THREE.Color(hex);
}

export const LIGHT_STREAM_VERT = /* glsl */ `
  varying vec2 vUv;
  varying float vDepth;
  uniform float uTime;
  uniform float uSpeed;
  uniform float uPhase;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float wave = sin(uv.x * 10.0 - uTime * uSpeed + uPhase) * 0.24;
    float ripple = cos(uv.x * 5.0 + uTime * (uSpeed * 0.65) + uPhase) * 0.14;
    pos.y += wave;
    pos.z += ripple;
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vDepth = -mvPos.z;
    gl_Position = projectionMatrix * mvPos;
  }
`;

export const LIGHT_STREAM_FRAG = /* glsl */ `
  varying vec2 vUv;
  varying float vDepth;
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uSpeed;
  uniform float uPhase;

  void main() {
    float pulse1 = pow(0.5 + 0.5 * sin(vUv.x * 14.0 - uTime * uSpeed * 1.4 + uPhase), 3.0);
    float pulse2 = pow(0.5 + 0.5 * sin(vUv.x * 7.0 - uTime * uSpeed * 0.9 - uPhase), 2.0);
    float core = 1.0 - abs(vUv.y - 0.5) * 2.0;
    core = smoothstep(0.0, 0.92, core);

    float endFade = smoothstep(0.0, 0.16, vUv.x) * smoothstep(1.0, 0.84, vUv.x);
    float depthFade = clamp(1.15 - vDepth * 0.045, 0.18, 0.92);

    vec3 col = mix(uColorA, uColorB, vUv.x * 0.7 + pulse2 * 0.3);
    col = clamp(col * (0.75 + pulse1 * 0.55), vec3(0.0), vec3(0.95));

    float alpha = core * endFade * depthFade * (0.28 + pulse1 * 0.46);
    alpha = clamp(alpha, 0.0, 0.78);
    gl_FragColor = vec4(col, alpha);
  }
`;

export const FIELD_PARTICLE_VERT = /* glsl */ `
  attribute float aScale;
  attribute float aSeed;
  uniform float uTime;
  uniform float uPixelRatio;
  varying float vAlpha;
  varying float vMix;

  void main() {
    vec3 pos = position;
    pos.y += sin(uTime * 0.55 + aSeed * 18.0 + pos.x * 0.4) * 0.28;
    pos.x += cos(uTime * 0.35 + aSeed * 12.0) * 0.18;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float rawSize = aScale * uPixelRatio * (52.0 / max(-mvPos.z, 2.2));
    gl_PointSize = clamp(rawSize, 1.5, 11.0);

    float twinkle = 0.5 + 0.5 * sin(uTime * 1.4 + aSeed * 31.4);
    vAlpha = clamp((0.28 + twinkle * 0.42) * smoothstep(16.0, 3.0, -mvPos.z), 0.08, 0.68);
    vMix = aSeed;
  }
`;

export const FIELD_PARTICLE_FRAG = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vAlpha;
  varying float vMix;

  void main() {
    vec2 c = gl_PointCoord - vec2(0.5);
    float d = length(c);
    if (d > 0.5) discard;
    float soft = smoothstep(0.5, 0.08, d);
    vec3 col = mix(uColorA, uColorB, vMix);
    gl_FragColor = vec4(col, soft * vAlpha);
  }
`;
