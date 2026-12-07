import { useEffect, useId, useRef } from "react";
import { cn } from "@/lib/utils";

type Pt = readonly [number, number];

/**
 * Exact dark-mode Trefoil Helix geometry (`brand/logo-kit/source/mohamed-reda-symbol-dark-accent.svg`).
 * Shifted by (+21.23, +19.61) in a 288x288 canonical box centered on its true 3-fold pivot (144, 144).
 */
const TREFOIL_PATHS = [
  "M 132.49 149.67 L 147.08 174.94 L 186.18 107.22 A 47.52 47.52 0 0 0 145.03 35.94 L 66.83 35.94 L 81.42 61.21 L 145.03 61.21 A 22.25 22.25 0 0 1 164.29 94.59 Z",
  "M 96.02 120.18 L 66.83 120.18 L 105.93 187.9 A 47.52 47.52 0 0 0 188.24 187.9 L 227.33 120.18 L 198.15 120.18 L 166.35 175.26 A 22.25 22.25 0 0 1 127.82 175.26 Z",
  "M 139.79 103.33 L 154.38 78.06 L 76.19 78.06 A 47.52 47.52 0 0 0 35.03 149.34 L 74.13 217.06 L 88.72 191.79 L 56.92 136.71 A 22.25 22.25 0 0 1 76.19 103.33 Z",
] as const;

// Exact reversed centerlines in unshifted 256x256 logo space (clockwise pour matching RIBBON_GEOMS!)
const RIBBON_CENTERLINES_LOCAL = [
  "M 54.13 48.58 L 145.03 48.58 A 34.88 34.88 0 0 1 175.24 100.9 L 129.79 179.62",
  "M 222.74 102.86 L 177.29 181.58 A 34.88 34.88 0 0 1 116.87 181.58 L 71.42 102.86",
  "M 91.42 221.74 L 45.98 143.02 A 34.88 34.88 0 0 1 76.19 90.7 L 167.08 90.7",
] as const;

const RIBBON_LEN = 262;
const RIBBON_SHIFT_X = 21.23;
const RIBBON_SHIFT_Y = 19.61;
const ARC_R = 34.88;
const BEAM_PTS = 16;

interface RibbonGeometry {
  p0: Pt;
  p1: Pt;
  p2: Pt;
  p3: Pt;
  arcCenter: Pt;
  angStart: number;
  angDelta: number;
  radius: number;
}

function makeRibbonGeom(
  rawP0: Pt,
  rawP1: Pt,
  rawP2: Pt,
  rawP3: Pt,
  reverse: boolean,
): RibbonGeometry {
  const s = (p: Pt): Pt => [p[0] + RIBBON_SHIFT_X, p[1] + RIBBON_SHIFT_Y];
  const a = s(rawP0);
  const b = s(rawP1);
  const c = s(rawP2);
  const d = s(rawP3);
  const p0 = reverse ? d : a;
  const p1 = reverse ? c : b;
  const p2 = reverse ? b : c;
  const p3 = reverse ? a : d;

  const mx = (p1[0] + p2[0]) * 0.5;
  const my = (p1[1] + p2[1]) * 0.5;
  const dx = p2[0] - p1[0];
  const dy = p2[1] - p1[1];
  const chord = Math.hypot(dx, dy) || 1;
  const h = Math.sqrt(Math.max(0, ARC_R * ARC_R - (chord * 0.5) ** 2));
  const o1: Pt = [mx + (dy / chord) * h, my - (dx / chord) * h];
  const o2: Pt = [mx - (dy / chord) * h, my + (dx / chord) * h];
  const arcCenter =
    Math.hypot(o1[0] - 144, o1[1] - 144) < Math.hypot(o2[0] - 144, o2[1] - 144)
      ? o1
      : o2;

  const angStart = Math.atan2(p1[1] - arcCenter[1], p1[0] - arcCenter[0]);
  const angEnd = Math.atan2(p2[1] - arcCenter[1], p2[0] - arcCenter[0]);
  let angDelta = (angEnd - angStart) % (Math.PI * 2);
  if (angDelta > Math.PI) angDelta -= Math.PI * 2;
  if (angDelta < -Math.PI) angDelta += Math.PI * 2;

  return { p0, p1, p2, p3, arcCenter, angStart, angDelta, radius: ARC_R };
}

const RIBBON_GEOMS: readonly RibbonGeometry[] = [
  makeRibbonGeom([129.79, 179.62], [175.24, 100.9], [145.03, 48.58], [54.13, 48.58], true),
  makeRibbonGeom([71.42, 102.86], [116.87, 181.58], [177.29, 181.58], [222.74, 102.86], true),
  makeRibbonGeom([167.08, 90.7], [76.19, 90.7], [45.98, 143.02], [91.42, 221.74], true),
];

function sampleRibbonPoint(g: RibbonGeometry, t: number): Pt {
  const seg1 = Math.hypot(g.p1[0] - g.p0[0], g.p1[1] - g.p0[1]);
  const arcLen = Math.abs(g.angDelta) * g.radius;
  const seg2 = Math.hypot(g.p3[0] - g.p2[0], g.p3[1] - g.p2[1]);
  const dist = clamp01(t) * (seg1 + arcLen + seg2);

  if (dist <= seg1) {
    const u = dist / seg1;
    return [lerp(g.p0[0], g.p1[0], u), lerp(g.p0[1], g.p1[1], u)];
  }
  if (dist <= seg1 + arcLen) {
    const u = (dist - seg1) / arcLen;
    const ang = g.angStart + g.angDelta * u;
    return [
      g.arcCenter[0] + g.radius * Math.cos(ang),
      g.arcCenter[1] + g.radius * Math.sin(ang),
    ];
  }
  const u = (dist - seg1 - arcLen) / seg2;
  return [lerp(g.p2[0], g.p3[0], u), lerp(g.p2[1], g.p3[1], u)];
}

function getRibbonEntryTangent(g: RibbonGeometry): Pt {
  const dx = g.p1[0] - g.p0[0];
  const dy = g.p1[1] - g.p0[1];
  const len = Math.hypot(dx, dy) || 1;
  return [dx / len, dy / len];
}

const INTRO_MS = 2450;
const DOCK_MS = 740;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOutQuart = (t: number) =>
  t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;

const MINT_RGB: [number, number, number] = [92, 225, 176];
const WHITE_RGB: [number, number, number] = [255, 255, 255];

function mixRgb(a: [number, number, number], b: [number, number, number], t: number): string {
  const k = clamp01(t);
  return `rgb(${Math.round(lerp(a[0], b[0], k))} ${Math.round(lerp(a[1], b[1], k))} ${Math.round(lerp(a[2], b[2], k))})`;
}

function evalQuad(p0: Pt, pc: Pt, p1: Pt, u: number): Pt {
  const m = 1 - u;
  return [
    m * m * p0[0] + 2 * m * u * pc[0] + u * u * p1[0],
    m * m * p0[1] + 2 * m * u * pc[1] + u * u * p1[1],
  ];
}

function evalCubic(p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt {
  const m = 1 - t;
  const m2 = m * m;
  const t2 = t * t;
  return [
    m2 * m * p0[0] + 3 * m2 * t * p1[0] + 3 * m * t2 * p2[0] + t2 * t * p3[0],
    m2 * m * p0[1] + 3 * m2 * t * p1[1] + 3 * m * t2 * p2[1] + t2 * t * p3[1],
  ];
}

interface StreamProfile {
  cutIdx: number;
  targetIdx: number;
  delay: number;
  startU: number;
  outSweep: number;
  lateralBend: number;
  approachTension: number;
}

function createStreamProfiles(): StreamProfile[] {
  const targets = [0, 1, 2];
  for (let i = targets.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [targets[i], targets[j]] = [targets[j], targets[i]];
  }
  const delays = [0, 0.04, 0.085];
  for (let i = delays.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [delays[i], delays[j]] = [delays[j], delays[i]];
  }

  // Alternating lateral sense with subtle per-load variation keeps every random run poised and balanced
  const parity = Math.random() < 0.5 ? 1 : -1;
  return [0, 1, 2].map((cutIdx) => ({
    cutIdx,
    targetIdx: targets[cutIdx],
    delay: delays[cutIdx],
    startU: 0.64 + Math.random() * 0.14,
    outSweep: 120 + Math.random() * 48,
    lateralBend: parity * (cutIdx === 1 ? -1 : 1) * (34 + Math.random() * 38),
    approachTension: 128 + Math.random() * 42,
  }));
}

// Native WebGL optical shader: clean architectural Y-fracture, coherent inverse-square
// laser filaments, subtle atmospheric scatter, and highlight-preserving filmic rolloff.
const VERT_SRC = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;

uniform vec2 u_res;
uniform vec2 u_origin;
uniform float u_pxPerUnit;
uniform float u_dpr;
uniform vec2 u_vbSize;
uniform float u_time;
uniform float u_peel;
uniform float u_bloomFade;
uniform vec3 u_bAlpha;
uniform vec3 u_moldProgress;
uniform vec2 u_b0[${BEAM_PTS}];
uniform vec2 u_b1[${BEAM_PTS}];
uniform vec2 u_b2[${BEAM_PTS}];
uniform vec2 u_hDir0;
uniform vec2 u_hDir1;
uniform vec2 u_hDir2;

float screenGrain(vec2 coord) {
  float n = dot(coord, vec2(12.9898, 78.233));
  return fract(sin(n) * 43758.5453);
}

float cellHash(vec3 cell) {
  vec3 k = fract(cell * vec3(0.1031, 0.1030, 0.0973));
  k += dot(k, k.yxz + 33.33);
  return fract((k.x + k.y) * k.z);
}

float smoothValNoise(vec3 pos) {
  vec3 base = floor(pos);
  vec3 frac = fract(pos);
  vec3 w = frac * frac * (3.0 - 2.0 * frac);

  float c000 = cellHash(base + vec3(0.0, 0.0, 0.0));
  float c100 = cellHash(base + vec3(1.0, 0.0, 0.0));
  float c010 = cellHash(base + vec3(0.0, 1.0, 0.0));
  float c110 = cellHash(base + vec3(1.0, 1.0, 0.0));
  float c001 = cellHash(base + vec3(0.0, 0.0, 1.0));
  float c101 = cellHash(base + vec3(1.0, 0.0, 1.0));
  float c011 = cellHash(base + vec3(0.0, 1.0, 1.0));
  float c111 = cellHash(base + vec3(1.0, 1.0, 1.0));

  float x0 = mix(mix(c000, c100, w.x), mix(c010, c110, w.x), w.y);
  float x1 = mix(mix(c001, c101, w.x), mix(c011, c111, w.x), w.y);
  return mix(x0, x1, w.z);
}

float layeredMist(vec3 pos) {
  float sum = 0.0;
  float weight = 0.5;
  for (int i = 0; i < 3; i++) {
    sum += weight * smoothValNoise(pos);
    pos = pos * 2.04 + vec3(11.4, 6.9, 4.7);
    weight *= 0.5;
  }
  return sum;
}

vec2 distToSeg(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float proj = clamp(dot(pa, ba) / max(dot(ba, ba), 0.0001), 0.0, 1.0);
  return vec2(length(pa - ba * proj), proj);
}

// Smooth studio highlight rolloff: pure black floor, true brand mint/emerald tones, crisp incandescent white core
vec3 toneMapFilmic(vec3 rad) {
  vec3 boosted = rad * 1.08;
  vec3 curved = (boosted * (2.35 * boosted + 0.03)) / (boosted * (2.32 * boosted + 0.60) + 0.12);
  return clamp(curved, 0.0, 1.0);
}

vec3 evalBeam(
  vec2 p,
  vec2 pts[${BEAM_PTS}],
  vec2 hDir,
  float alpha,
  float moldT,
  float haze,
  float plasma
) {
  if (alpha <= 0.002) return vec3(0.0);

  float minD = 1e6;
  float bestU = 0.0;
  float accumCore = 0.0;
  float accumHalo = 0.0;

  for (int i = 0; i < ${BEAM_PTS - 1}; i++) {
    vec2 a = pts[i];
    vec2 b = pts[i + 1];
    vec2 sh = distToSeg(p, a, b);
    float d = sh.x;
    float u = (float(i) + sh.y) / float(${BEAM_PTS - 1});

    float uSafe = max(u, 0.0001);
    float energyU = pow(uSafe, 1.18) * smoothstep(0.0, 0.14, u);
    // Surgical optical thickness: razor-clean calligraphic light ribbon tightening into logo mold
    float widthScale = mix(1.0, 0.72, moldT);
    float segR = mix(0.65, 2.45, pow(uSafe, 0.85)) * widthScale;
    accumCore += energyU / (d * d + segR * segR);
    accumHalo += energyU * exp(-d * 0.04);

    if (d < minD) {
      minD = d;
      bestU = u;
    }
  }

  // Calm silky fluid coherence along the beam body
  float silk = 0.90 + 0.20 * plasma;
  float coreField = accumCore * 14.5 * silk;

  // Razor-sharp incandescent spine
  float tipBoost = smoothstep(0.10, 1.0, bestU);
  float filamentR = mix(0.36, 1.22, tipBoost) * mix(1.0, 0.78, moldT);
  float filament = (12.5 * tipBoost) / (minD * minD + filamentR * filamentR);

  // Restrained, clean physical light scatter — never washes out dark obsidian negative space
  float scatter = (accumHalo * 0.048) * (0.45 + 0.95 * haze) * exp(-minD * 0.025) * mix(1.0, 0.50, moldT);

  // Brand-faithful palette: Alabaster White filament -> Signal Mint (#5CE1B0) corona -> Meridian Emerald (#0F6E52) scatter
  vec3 cCore = vec3(0.92, 1.0, 0.96);
  vec3 cMint = vec3(0.16, 0.86, 0.60);
  vec3 cEmerald = vec3(0.03, 0.36, 0.25);
  vec3 cSpectral = vec3(0.10, 0.76, 0.78);

  // Subtle refractive quartz dispersion right on the beam edge shoulder
  float edgeDispersion = exp(-abs(minD - 3.0) * 0.48) * tipBoost * 0.24 * (1.0 - moldT * 0.5);

  // Sleek velocity-aligned directional tip focus (continuous fluid light edge, zero round dot or flare bars)
  vec2 headPt = pts[${BEAM_PTS - 1}];
  vec2 q = p - headPt;
  vec2 hPerp = vec2(-hDir.y, hDir.x);
  vec2 qVel = vec2(dot(q, hDir) * 0.42, dot(q, hPerp) * 2.15);
  float dVel2 = dot(qVel, qVel);
  float tipFocus = (48.0 / (dVel2 + 5.2)) * mix(0.40, 0.20, moldT);

  // Cooling transition as molten beam seals cleanly into the vector ribbon
  float cooling = mix(1.0, 0.62, moldT);

  vec3 hdr = cCore * ((filament + tipFocus) * cooling)
           + cMint * (coreField * 0.78)
           + cEmerald * (scatter * 1.15)
           + cSpectral * edgeDispersion;

  return hdr * alpha;
}

vec3 evalPeelingLight(vec2 p, float peel, float haze) {
  if (peel >= 0.995) return vec3(0.0);
  if (peel <= 0.002) {
    // Pure, calm Alabaster studio light sheet (#F7F7F4 under filmic curve)
    return vec3(6.2, 6.4, 6.0);
  }

  vec2 c = vec2(144.0, 144.0 + u_vbSize.y * 0.04);
  vec2 d = p - c;

  float nx = d.x / max(u_vbSize.x * 0.5, 1.0);
  float ny = d.y / max(u_vbSize.y * 0.5, 1.0);

  float yCutLeft = -u_vbSize.y * (0.04 * abs(nx) + 0.36 * nx * nx);
  float yCutRight = -u_vbSize.y * (0.34 * max(0.0, nx) + 0.16 * nx * nx);
  float xCutBot = u_vbSize.x * 0.025 * max(0.0, ny);

  float maxTravel = length(u_vbSize) * 0.66;
  float shift = pow(max(peel, 0.0001), 1.48) * maxTravel;
  float waveEnv = sin(peel * 3.14159265);
  // Subtle silky edge fluidity without blurring the crisp architectural Y-fracture
  float silkyRipple = (haze - 0.5) * 8.5 * waveEnv;

  float yTopBoundary = mix(yCutLeft, yCutRight, smoothstep(-0.06, 0.06, nx));
  float sdTop = (d.y - yTopBoundary) + shift + silkyRipple;

  float sdRightA = (yCutRight - d.y) + shift * 0.55 + silkyRipple;
  float sdRightB = (xCutBot - d.x) + shift * 0.85 + silkyRipple;
  float kSmooth = 12.0;
  float sdBotRight = max(sdRightA, sdRightB) + max(0.0, kSmooth - abs(sdRightA - sdRightB)) * 0.25;

  float sdLeftA = (yCutLeft - d.y) + shift * 0.55 + silkyRipple;
  float sdLeftB = (d.x - xCutBot) + shift * 0.85 + silkyRipple;
  float sdBotLeft = max(sdLeftA, sdLeftB) + max(0.0, kSmooth - abs(sdLeftA - sdLeftB)) * 0.25;

  float sd = min(sdTop, min(sdBotRight, sdBotLeft));

  float panelFade = 1.0 - smoothstep(0.74, 1.0, peel);
  // Crisp sub-pixel anti-aliased edge along the parting light sheets
  float aa = 1.25 / max(u_pxPerUnit, 0.5);
  float inside = smoothstep(aa, -aa, sd);
  float outsideD = max(0.0, sd);

  // Whisper-thin refracted optical rim hugging the parting cut (clean obsidian inside the fissure!)
  float rimEnv = sin(clamp(peel / 0.86, 0.0, 1.0) * 3.14159265);
  float razorRim = (38.0 / (outsideD * outsideD + 4.8)) * rimEnv;
  float subtleBleed = exp(-outsideD * 0.068) * (0.45 + 0.65 * haze) * waveEnv * 0.32;

  vec3 sheetColor = mix(vec3(6.2, 6.4, 6.0), vec3(4.6, 5.8, 5.2), peel * 0.3);
  vec3 rimColor = vec3(0.55, 1.0, 0.84);
  vec3 bleedColor = vec3(0.05, 0.42, 0.30);

  return (sheetColor * inside + rimColor * (razorRim * 0.28) + bleedColor * subtleBleed) * panelFade;
}

void main() {
  vec2 cssPx = vec2(gl_FragCoord.x, u_res.y - gl_FragCoord.y) / u_dpr;
  vec2 p = (cssPx - u_origin) / u_pxPerUnit;

  float haze = layeredMist(vec3(p * 0.009, u_time * 0.36));
  float plasma = layeredMist(vec3(p * 0.032 - vec2(u_time * 0.75, -u_time * 0.45), u_time * 1.1));

  vec3 hdr = vec3(0.0);

  hdr += evalPeelingLight(p, u_peel, haze);

  if (u_bloomFade > 0.002) {
    vec3 beams = vec3(0.0);
    beams += evalBeam(p, u_b0, u_hDir0, u_bAlpha.x, u_moldProgress.x, haze, plasma);
    beams += evalBeam(p, u_b1, u_hDir1, u_bAlpha.y, u_moldProgress.y, haze, plasma);
    beams += evalBeam(p, u_b2, u_hDir2, u_bAlpha.z, u_moldProgress.z, haze, plasma);
    hdr += beams * u_bloomFade;
  }

  vec3 col = toneMapFilmic(hdr);
  col = pow(col, vec3(1.0 / 2.2));
  col += (screenGrain(gl_FragCoord.xy + fract(u_time) * 37.0) - 0.5) / 255.0;

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

export interface LogoLoaderProps {
  className?: string;
  appReady?: boolean;
  onComplete?: () => void;
}

export function LogoLoader({
  className,
  appReady = false,
  onComplete,
}: LogoLoaderProps) {
  const uid = useId().replace(/:/g, "");

  const containerRef = useRef<HTMLDivElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const glCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const logoSvgRef = useRef<SVGSVGElement | null>(null);
  const pourPathRefs = useRef<(SVGPathElement | null)[]>([]);
  const solidPathRefs = useRef<(SVGPathElement | null)[]>([]);
  const flyerRef = useRef<SVGSVGElement | null>(null);
  const flyerPathRefs = useRef<(SVGPathElement | null)[]>([]);

  const appReadyRef = useRef(appReady);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    appReadyRef.current = appReady;
    if (
      appReady &&
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      delete document.documentElement.dataset.logoIntro;
      onCompleteRef.current?.();
    }
  }, [appReady]);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const glCanvas = glCanvasRef.current;
    const logoSvg = logoSvgRef.current;
    if (!glCanvas || !logoSvg) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rootEl = document.documentElement;
    rootEl.dataset.logoIntro = "active";

    const profiles = createStreamProfiles();

    let viewW = 1440;
    let viewH = 900;
    let dpr = 1;
    let logoPx = 360;
    let pxPerUnit = 1.25;
    let originX = 540;
    let originY = 270;

    const syncViewport = () => {
      viewW = Math.max(window.innerWidth || 1440, 320);
      viewH = Math.max(window.innerHeight || 900, 320);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      glCanvas.width = Math.round(viewW * dpr);
      glCanvas.height = Math.round(viewH * dpr);

      logoPx = Math.min(440, Math.max(230, Math.min(viewW, viewH) * 0.52));
      pxPerUnit = logoPx / 288;
      originX = viewW * 0.5 - 144 * pxPerUnit;
      originY = viewH * 0.5 - 144 * pxPerUnit;

      // Keep crisp vector Trefoil Helix SVG aligned pixel-for-pixel with WebGL canonical space
      const svgSize = 256 * pxPerUnit;
      logoSvg.style.width = `${svgSize.toFixed(2)}px`;
      logoSvg.style.height = `${svgSize.toFixed(2)}px`;
      logoSvg.style.transform = `translate3d(${(originX + RIBBON_SHIFT_X * pxPerUnit).toFixed(2)}px, ${(originY + RIBBON_SHIFT_Y * pxPerUnit).toFixed(2)}px, 0)`;
    };

    syncViewport();

    let staticShown = false;
    const showCrispStaticLogo = () => {
      if (staticShown) return;
      staticShown = true;
      if (glCanvasRef.current) {
        glCanvasRef.current.style.opacity = "0";
        glCanvasRef.current.style.backgroundColor = "transparent";
      }
      for (let i = 0; i < 3; i++) {
        const sEl = solidPathRefs.current[i];
        const pEl = pourPathRefs.current[i];
        if (sEl) sEl.setAttribute("opacity", "1");
        if (pEl) pEl.setAttribute("opacity", "0");
      }
    };

    if (reducedMotion) {
      showCrispStaticLogo();
      if (appReadyRef.current) {
        delete rootEl.dataset.logoIntro;
        onCompleteRef.current?.();
      }
      window.addEventListener("resize", syncViewport);
      return () => {
        window.removeEventListener("resize", syncViewport);
        delete rootEl.dataset.logoIntro;
      };
    }

    // Initialize native WebGL shader (zero external dependencies)
    const rawGl =
      glCanvas.getContext("webgl", { alpha: false, antialias: false, depth: false, stencil: false }) ??
      glCanvas.getContext("experimental-webgl", { alpha: false, antialias: false });
    const gl = rawGl instanceof WebGLRenderingContext ? rawGl : null;

    let program: WebGLProgram | null = null;
    let quadBuf: WebGLBuffer | null = null;
    if (gl) {
      const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
      if (vs && fs) {
        program = gl.createProgram();
        if (program) {
          gl.attachShader(program, vs);
          gl.attachShader(program, fs);
          gl.linkProgram(program);
          if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            gl.deleteProgram(program);
            program = null;
          }
        }
        gl.deleteShader(vs);
        gl.deleteShader(fs);
      }

      if (program) {
        gl.useProgram(program);
        quadBuf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
        gl.bufferData(
          gl.ARRAY_BUFFER,
          new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
          gl.STATIC_DRAW,
        );
        const aPos = gl.getAttribLocation(program, "a_pos");
        gl.enableVertexAttribArray(aPos);
        gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
      }
    }

    // Fallback gracefully if WebGL is disabled on device
    if (!gl || !program) {
      showCrispStaticLogo();
    }

    const uRes = gl && program ? gl.getUniformLocation(program, "u_res") : null;
    const uOrigin = gl && program ? gl.getUniformLocation(program, "u_origin") : null;
    const uPxPerUnit = gl && program ? gl.getUniformLocation(program, "u_pxPerUnit") : null;
    const uDpr = gl && program ? gl.getUniformLocation(program, "u_dpr") : null;
    const uVbSize = gl && program ? gl.getUniformLocation(program, "u_vbSize") : null;
    const uTime = gl && program ? gl.getUniformLocation(program, "u_time") : null;
    const uPeel = gl && program ? gl.getUniformLocation(program, "u_peel") : null;
    const uBloomFade = gl && program ? gl.getUniformLocation(program, "u_bloomFade") : null;
    const uBAlpha = gl && program ? gl.getUniformLocation(program, "u_bAlpha") : null;
    const uMoldProgress = gl && program ? gl.getUniformLocation(program, "u_moldProgress") : null;
    const uB0 = gl && program ? gl.getUniformLocation(program, "u_b0") : null;
    const uB1 = gl && program ? gl.getUniformLocation(program, "u_b1") : null;
    const uB2 = gl && program ? gl.getUniformLocation(program, "u_b2") : null;
    const uHDir0 = gl && program ? gl.getUniformLocation(program, "u_hDir0") : null;
    const uHDir1 = gl && program ? gl.getUniformLocation(program, "u_hDir1") : null;
    const uHDir2 = gl && program ? gl.getUniformLocation(program, "u_hDir2") : null;

    const beamArrays = [
      new Float32Array(BEAM_PTS * 2),
      new Float32Array(BEAM_PTS * 2),
      new Float32Array(BEAM_PTS * 2),
    ];
    const headDirs: [number, number][] = [
      [1, 0],
      [1, 0],
      [1, 0],
    ];
    const beamAlphas = [0, 0, 0];
    const beamMold = [0, 0, 0];

    const sampleStreamPath = (
      prof: StreamProfile,
      cutStart: Pt,
      cutCtrl: Pt,
      cutEnd: Pt,
      s: number,
    ): Pt => {
      const geom = RIBBON_GEOMS[prof.targetIdx];
      if (s <= 0.58) {
        const u = s / 0.58;
        const p0 = evalQuad(cutStart, cutCtrl, cutEnd, prof.startU);
        const pNext = evalQuad(cutStart, cutCtrl, cutEnd, Math.max(0.05, prof.startU - 0.12));
        const dx = pNext[0] - p0[0];
        const dy = pNext[1] - p0[1];
        const len = Math.hypot(dx, dy) || 1;
        const tx = dx / len;
        const ty = dy / len;
        const nx = -ty;
        const ny = tx;

        const pEntry = geom.p0;
        const [etx, ety] = getRibbonEntryTangent(geom);

        const c1: Pt = [
          p0[0] + tx * prof.outSweep + nx * prof.lateralBend,
          p0[1] + ty * prof.outSweep + ny * prof.lateralBend,
        ];
        const c2: Pt = [
          pEntry[0] - etx * prof.approachTension,
          pEntry[1] - ety * prof.approachTension,
        ];
        return evalCubic(p0, c1, c2, pEntry, u);
      }
      return sampleRibbonPoint(geom, (s - 0.58) / 0.42);
    };

    const startTime = performance.now();
    let dockStartTime: number | null = null;
    let dockGeometry: {
      startLeft: number;
      startTop: number;
      startSize: number;
      targetLeft: number;
      targetTop: number;
      targetSize: number;
      hasTarget: boolean;
    } | null = null;
    let rafId = 0;

    const renderIntro = (p: number, elapsedSec: number) => {
      const vbX = -originX / pxPerUnit;
      const vbY = -originY / pxPerUnit;
      const vbW = viewW / pxPerUnit;
      const vbH = viewH / pxPerUnit;
      const pad = 120;

      const center: Pt = [144, 144 + vbH * 0.04];
      const pTL: Pt = [vbX - pad, vbY + vbH * 0.12];
      const cTL: Pt = [144 - vbW * 0.24, center[1] + vbH * 0.01];
      const pTR: Pt = [vbX + vbW + pad, vbY + vbH * 0.04];
      const cTR: Pt = [144 + vbW * 0.22, center[1] - vbH * 0.14];
      const pB: Pt = [144 + vbW * 0.03, vbY + vbH + pad];
      const cB: Pt = [144 + vbW * 0.01, center[1] + vbH * 0.28];

      const cuts: readonly [Pt, Pt, Pt][] = [
        [center, cTL, pTL],
        [center, cTR, pTR],
        [center, cB, pB],
      ];

      const peelT = easeInOutCubic(clamp01((p - 0.06) / 0.42));
      const streamGlobal = clamp01((p - 0.16) / 0.72);
      const bloomFade = 1 - easeInOutCubic(clamp01((p - 0.86) / 0.13));

      // Update the 3 analytical beam polylines + reveal exact razor-sharp SVG logo ribbons behind the laser heads
      for (let i = 0; i < 3; i++) {
        const prof = profiles[i];
        const localT = clamp01((streamGlobal - prof.delay) / (1 - 0.085));
        const headS = easeInOutCubic(localT);
        const tailWindow = lerp(0.52, 0.09, Math.pow(localT, 2.0));
        const tailS = clamp01(headS - tailWindow);
        const cut = cuts[prof.cutIdx];

        const arr = beamArrays[i];
        for (let k = 0; k < BEAM_PTS; k++) {
          const s = lerp(tailS, headS, k / (BEAM_PTS - 1));
          const pt = sampleStreamPath(prof, cut[0], cut[1], cut[2], s);
          arr[k * 2] = pt[0];
          arr[k * 2 + 1] = pt[1];
        }

        const hx = arr[(BEAM_PTS - 1) * 2] - arr[(BEAM_PTS - 2) * 2];
        const hy = arr[(BEAM_PTS - 1) * 2 + 1] - arr[(BEAM_PTS - 2) * 2 + 1];
        const hLen = Math.hypot(hx, hy) || 1;
        headDirs[i] = [hx / hLen, hy / hLen];

        const birth = easeOutCubic(clamp01(localT / 0.14));
        const merge = 1 - easeInOutCubic(clamp01((localT - 0.88) / 0.12));
        beamAlphas[i] = localT > 0.005 ? birth * merge : 0;
        beamMold[i] = easeInOutCubic(clamp01((headS - 0.54) / 0.32));

        // Pour crisp official vector SVG ribbon cleanly behind the glowing WebGL laser head
        const pourEl = pourPathRefs.current[prof.targetIdx];
        const solidEl = solidPathRefs.current[prof.targetIdx];
        if (headS <= 0.58) {
          if (pourEl) {
            pourEl.setAttribute("opacity", "0");
            pourEl.setAttribute("stroke-dashoffset", String(RIBBON_LEN));
          }
          if (solidEl) solidEl.setAttribute("opacity", "0");
        } else {
          const pourU = clamp01((headS - 0.58) / 0.42);
          if (pourU >= 0.995) {
            if (solidEl) solidEl.setAttribute("opacity", "1");
            if (pourEl) pourEl.setAttribute("opacity", "0");
          } else {
            if (solidEl) solidEl.setAttribute("opacity", "0");
            if (pourEl) {
              pourEl.setAttribute("opacity", "1");
              pourEl.setAttribute("stroke-dashoffset", (RIBBON_LEN * (1 - pourU)).toFixed(1));
            }
          }
        }
      }

      // Render WebGL optical frame
      if (gl && program) {
        gl.viewport(0, 0, glCanvas.width, glCanvas.height);
        gl.useProgram(program);
        gl.uniform2f(uRes, glCanvas.width, glCanvas.height);
        gl.uniform2f(uOrigin, originX, originY);
        gl.uniform1f(uPxPerUnit, pxPerUnit);
        gl.uniform1f(uDpr, dpr);
        gl.uniform2f(uVbSize, vbW, vbH);
        gl.uniform1f(uTime, elapsedSec);
        gl.uniform1f(uPeel, peelT);
        gl.uniform1f(uBloomFade, bloomFade);
        gl.uniform3f(uBAlpha, beamAlphas[0], beamAlphas[1], beamAlphas[2]);
        gl.uniform3f(uMoldProgress, beamMold[0], beamMold[1], beamMold[2]);
        gl.uniform2fv(uB0, beamArrays[0]);
        gl.uniform2fv(uB1, beamArrays[1]);
        gl.uniform2fv(uB2, beamArrays[2]);
        gl.uniform2f(uHDir0, headDirs[0][0], headDirs[0][1]);
        gl.uniform2f(uHDir1, headDirs[1][0], headDirs[1][1]);
        gl.uniform2f(uHDir2, headDirs[2][0], headDirs[2][1]);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
        if (glCanvas.style.backgroundColor !== "transparent") {
          glCanvas.style.backgroundColor = "transparent";
        }
      }
    };

    const startDocking = (now: number) => {
      dockStartTime = now;
      const startLeft = originX + RIBBON_SHIFT_X * pxPerUnit;
      const startTop = originY + RIBBON_SHIFT_Y * pxPerUnit;
      const startSize = 256 * pxPerUnit;

      const targetEl = document.querySelector<SVGSVGElement>("[data-brand-logo-mark]");
      const rect = targetEl?.getBoundingClientRect();
      const hasTarget = Boolean(rect && rect.width > 0 && rect.height > 0);

      dockGeometry = {
        startLeft,
        startTop,
        startSize,
        targetLeft: hasTarget && rect ? rect.left : startLeft,
        targetTop: hasTarget && rect ? rect.top : startTop,
        targetSize: hasTarget && rect ? rect.width : startSize,
        hasTarget,
      };

      if (glCanvasRef.current) glCanvasRef.current.style.opacity = "0";
      if (logoSvgRef.current) logoSvgRef.current.style.opacity = "0";
      if (flyerRef.current) {
        flyerRef.current.style.display = "block";
        flyerRef.current.style.width = `${startSize.toFixed(2)}px`;
        flyerRef.current.style.height = `${startSize.toFixed(2)}px`;
        flyerRef.current.style.transform = `translate3d(${startLeft.toFixed(2)}px, ${startTop.toFixed(2)}px, 0) scale(1)`;
      }
      if (containerRef.current) {
        containerRef.current.style.pointerEvents = "none";
      }
    };

    const tick = (now: number) => {
      const elapsed = now - startTime;

      if (dockStartTime === null) {
        if (elapsed < INTRO_MS) {
          renderIntro(elapsed / INTRO_MS, elapsed / 1000);
        } else if (!appReadyRef.current) {
          // Dead-still crisp logo while slow connections finish loading (zero pump!)
          showCrispStaticLogo();
        } else {
          showCrispStaticLogo();
          startDocking(now);
        }
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      const rawDock = clamp01((now - dockStartTime) / DOCK_MS);
      const moveT = easeInOutQuart(rawDock);
      const fadeBg = 1 - easeInOutCubic(clamp01(rawDock / 0.66));

      if (backdropRef.current) {
        backdropRef.current.style.opacity = fadeBg.toFixed(3);
      }

      if (dockGeometry && flyerRef.current) {
        const targetEl = document.querySelector<SVGSVGElement>("[data-brand-logo-mark]");
        const liveRect = targetEl?.getBoundingClientRect();
        const tLeft =
          liveRect && liveRect.width > 0 ? liveRect.left : dockGeometry.targetLeft;
        const tTop =
          liveRect && liveRect.width > 0 ? liveRect.top : dockGeometry.targetTop;
        const tSize =
          liveRect && liveRect.width > 0 ? liveRect.width : dockGeometry.targetSize;

        if (dockGeometry.hasTarget || (liveRect && liveRect.width > 0)) {
          const arcLift = Math.sin(moveT * Math.PI) * -10;
          const x = lerp(dockGeometry.startLeft, tLeft, moveT);
          const y = lerp(dockGeometry.startTop, tTop, moveT) + arcLift;
          const s = lerp(1, tSize / dockGeometry.startSize, moveT);
          flyerRef.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${s.toFixed(4)})`;

          const colorT = easeInOutCubic(clamp01((rawDock - 0.16) / 0.72));
          const col = mixRgb(MINT_RGB, WHITE_RGB, colorT);
          for (const pathEl of flyerPathRefs.current) {
            if (pathEl) pathEl.setAttribute("fill", col);
          }
        } else {
          flyerRef.current.style.opacity = (1 - easeInOutCubic(rawDock)).toFixed(3);
        }
      }

      if (rawDock >= 1) {
        delete rootEl.dataset.logoIntro;
        onCompleteRef.current?.();
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    renderIntro(0, 0);
    rafId = window.requestAnimationFrame(tick);
    window.addEventListener("resize", syncViewport);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", syncViewport);
      if (gl) {
        if (quadBuf) gl.deleteBuffer(quadBuf);
        if (program) gl.deleteProgram(program);
      }
      delete rootEl.dataset.logoIntro;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn("logo-loader fixed inset-0 z-[100] overflow-hidden", className)}
      role="status"
    >
      <span className="sr-only">Loading website</span>

      <div
        ref={backdropRef}
        className="absolute inset-0 bg-black"
        aria-hidden="true"
      />

      {/* Razor-sharp official vector Trefoil Helix poured cleanly behind the WebGL laser heads */}
      <svg
        ref={logoSvgRef}
        className="pointer-events-none fixed top-0 left-0 origin-top-left"
        viewBox="0 0 256 256"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          {TREFOIL_PATHS.map((d, idx) => (
            <clipPath key={idx} id={`${uid}-clip-${idx}`}>
              <path d={d} />
            </clipPath>
          ))}
        </defs>
        {TREFOIL_PATHS.map((d, idx) => (
          <g key={idx}>
            <g clipPath={`url(#${uid}-clip-${idx})`}>
              <path
                ref={(el) => {
                  pourPathRefs.current[idx] = el;
                }}
                d={RIBBON_CENTERLINES_LOCAL[idx]}
                stroke="#5CE1B0"
                strokeWidth="33"
                strokeLinecap="round"
                strokeDasharray={RIBBON_LEN}
                strokeDashoffset={RIBBON_LEN}
                opacity="0"
              />
            </g>
            <path
              ref={(el) => {
                solidPathRefs.current[idx] = el;
              }}
              d={d}
              fill="#5CE1B0"
              opacity="0"
            />
          </g>
        ))}
      </svg>

      {/* Native WebGL optical shader composited cleanly over vector logo ribbons */}
      <canvas
        ref={glCanvasRef}
        className="pointer-events-none relative block h-full w-full bg-[#F7F7F4] mix-blend-screen"
        aria-hidden="true"
      />

      {/* Pixel-exact GPU flying SVG docking directly into BrandLogo beside "Mohamed©" */}
      <svg
        ref={flyerRef}
        className="pointer-events-none fixed top-0 left-0 hidden origin-top-left will-change-transform"
        viewBox="0 0 256 256"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {TREFOIL_PATHS.map((d, idx) => (
          <path
            key={idx}
            ref={(el) => {
              flyerPathRefs.current[idx] = el;
            }}
            d={d}
            fill="#5CE1B0"
          />
        ))}
      </svg>
    </div>
  );
}

export default LogoLoader;
