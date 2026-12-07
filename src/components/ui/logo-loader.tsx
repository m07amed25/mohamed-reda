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
const BEAM_PTS = 11;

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

const INTRO_MS = 1850;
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

function evalCubic(p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt {
  const m = 1 - t;
  const m2 = m * m;
  const t2 = t * t;
  return [
    m2 * m * p0[0] + 3 * m2 * t * p1[0] + 3 * m * t2 * p2[0] + t2 * t * p3[0],
    m2 * m * p0[1] + 3 * m2 * t * p1[1] + 3 * m * t2 * p2[1] + t2 * t * p3[1],
  ];
}

// Unified curved Y-split equations centered on the Trefoil Helix pivot (144, 144).
// Shared bit-for-bit with the GLSL shader so every laser beam is born directly inside its split seam.
function evalYCutPoint(cutIdx: number, t: number, vbW: number, vbH: number): Pt {
  const hx = vbW * 0.5;
  const hy = vbH * 0.5;
  if (cutIdx === 0) {
    return [144 - t * hx, 144 - vbH * (0.05 * t + 0.34 * t * t)];
  }
  if (cutIdx === 1) {
    return [144 + t * hx, 144 - vbH * (0.28 * t + 0.15 * t * t)];
  }
  return [144 + vbW * (0.022 * t * t), 144 + t * hy];
}

// Exact inward unit tangent along each Y-split arm (direction of decreasing t toward the logo)
function evalYCutInwardTangent(cutIdx: number, t: number, vbW: number, vbH: number): Pt {
  const hx = vbW * 0.5;
  const hy = vbH * 0.5;
  let dx: number;
  let dy: number;
  if (cutIdx === 0) {
    dx = hx;
    dy = vbH * (0.05 + 0.68 * t);
  } else if (cutIdx === 1) {
    dx = -hx;
    dy = vbH * (0.28 + 0.3 * t);
  } else {
    dx = -vbW * (0.044 * t);
    dy = -hy;
  }
  const len = Math.hypot(dx, dy) || 1;
  return [dx / len, dy / len];
}

interface StreamProfile {
  cutIdx: number;
  targetIdx: number;
  delay: number;
  cutStartT: number;
  detachT: number;
  outFactor: number;
  inFactor: number;
}

function createStreamProfiles(): StreamProfile[] {
  const targets = [0, 1, 2];
  for (let i = targets.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [targets[i], targets[j]] = [targets[j], targets[i]];
  }
  const delays = [0, 0.035, 0.075];
  for (let i = delays.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [delays[i], delays[j]] = [delays[j], delays[i]];
  }

  return [0, 1, 2].map((cutIdx) => {
    const targetIdx = targets[cutIdx];
    const baseDetach = cutIdx === 2 && targetIdx === 2 ? 0.68 : 0.50;
    return {
      cutIdx,
      targetIdx,
      delay: delays[cutIdx],
      cutStartT: (cutIdx === 2 && targetIdx === 2 ? 0.88 : 0.78) + Math.random() * 0.08,
      detachT: baseDetach + Math.random() * 0.08,
      outFactor: 0.34 + Math.random() * 0.1,
      inFactor: 0.36 + Math.random() * 0.1,
    };
  });
}

// High-FPS native WebGL optical shader for the 3 laser ribbons forming the Trefoil Helix:
//   - Per-beam AABB early-out (~88% of screen pixels skip all segment loops)
//   - Zero pow()/exp()/sqrt() inside inner segment loops (pure squared-distance inverse-square math)
const VERT_SRC = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;

uniform vec2 u_res;
uniform vec2 u_cssPerPx;
uniform vec2 u_origin;
uniform float u_pxPerUnit;
uniform float u_time;
uniform float u_bloomFade;
uniform vec3 u_bAlpha;
uniform vec3 u_moldProgress;
uniform vec4 u_bBox0;
uniform vec4 u_bBox1;
uniform vec4 u_bBox2;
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

float silkWave(vec2 p, float t) {
  float a = sin(p.x * 0.022 + t * 1.1) * cos(p.y * 0.024 - t * 0.85);
  float b = sin((p.x - p.y) * 0.015 + t * 0.65);
  return 0.5 + 0.28 * a + 0.22 * b;
}

vec2 distSqToSeg(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float proj = clamp(dot(pa, ba) / max(dot(ba, ba), 0.0001), 0.0, 1.0);
  vec2 diff = pa - ba * proj;
  return vec2(dot(diff, diff), proj);
}

vec3 toneMapFilmic(vec3 rad) {
  vec3 boosted = rad * 1.08;
  vec3 curved = (boosted * (2.35 * boosted + 0.03)) / (boosted * (2.32 * boosted + 0.60) + 0.12);
  return clamp(curved, 0.0, 1.0);
}

vec3 evalBeam(
  vec2 p,
  vec2 pts[${BEAM_PTS}],
  vec4 box,
  vec2 hDir,
  float alpha,
  float moldT,
  float t
) {
  if (alpha <= 0.002 || p.x < box.x || p.x > box.z || p.y < box.y || p.y > box.w) {
    return vec3(0.0);
  }

  float minD2 = 1e9;
  float bestU = 0.0;
  float accumCore = 0.0;
  float widthScale = mix(1.0, 0.72, moldT);

  for (int i = 0; i < ${BEAM_PTS - 1}; i++) {
    vec2 sh = distSqToSeg(p, pts[i], pts[i + 1]);
    float d2 = sh.x;
    float u = (float(i) + sh.y) * ${(1 / (11 - 1)).toFixed(6)};

    float energyU = u * smoothstep(0.0, 0.15, u);
    float segR = (0.65 + 1.85 * u) * widthScale;
    accumCore += energyU / (d2 + segR * segR);

    if (d2 < minD2) {
      minD2 = d2;
      bestU = u;
    }
  }

  float minD = sqrt(minD2);
  float support = smoothstep(128.0, 24.0, minD);
  if (support <= 0.0001) return vec3(0.0);

  float silk = 0.90 + 0.20 * silkWave(p * 1.35, t * 1.8);
  float coreField = accumCore * 21.5 * silk;

  float tipBoost = smoothstep(0.10, 1.0, bestU);
  float filamentR = mix(0.36, 1.25, tipBoost) * mix(1.0, 0.78, moldT);
  float filament = (13.0 * tipBoost) / (minD2 + filamentR * filamentR);

  float scatter = (1.0 / (1.0 + minD2 * 0.0022)) * tipBoost * 0.34 * mix(1.0, 0.45, moldT);

  vec3 cCore = vec3(0.92, 1.0, 0.96);
  vec3 cMint = vec3(0.16, 0.86, 0.60);
  vec3 cEmerald = vec3(0.03, 0.36, 0.25);
  vec3 cSpectral = vec3(0.10, 0.76, 0.78);

  float edgeDiff = minD - 3.0;
  float edgeDispersion = (1.0 / (1.0 + edgeDiff * edgeDiff * 0.35)) * tipBoost * 0.22 * (1.0 - moldT * 0.5);

  vec2 headPt = pts[${BEAM_PTS - 1}];
  vec2 q = p - headPt;
  vec2 hPerp = vec2(-hDir.y, hDir.x);
  vec2 qVel = vec2(dot(q, hDir) * 0.42, dot(q, hPerp) * 2.15);
  float dVel2 = dot(qVel, qVel);
  float tipFocus = (48.0 / (dVel2 + 5.2)) * mix(0.40, 0.20, moldT);

  float cooling = mix(1.0, 0.62, moldT);

  vec3 hdr = cCore * ((filament + tipFocus) * cooling)
           + cMint * (coreField * 0.78)
           + cEmerald * scatter
           + cSpectral * edgeDispersion;

  return hdr * (alpha * support * support);
}

void main() {
  if (u_bloomFade <= 0.002) {
    gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }

  vec2 cssPx = vec2(gl_FragCoord.x, u_res.y - gl_FragCoord.y) * u_cssPerPx;
  vec2 p = (cssPx - u_origin) / u_pxPerUnit;

  vec3 hdr = (evalBeam(p, u_b0, u_bBox0, u_hDir0, u_bAlpha.x, u_moldProgress.x, u_time)
            + evalBeam(p, u_b1, u_bBox1, u_hDir1, u_bAlpha.y, u_moldProgress.y, u_time)
            + evalBeam(p, u_b2, u_bBox2, u_hDir2, u_bAlpha.z, u_moldProgress.z, u_time)) * u_bloomFade;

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
  onIntroSettled?: () => void;
  onComplete?: () => void;
}

export function LogoLoader({
  className,
  appReady = false,
  onIntroSettled,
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
  const onIntroSettledRef = useRef(onIntroSettled);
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
    onIntroSettledRef.current = onIntroSettled;
  }, [onIntroSettled]);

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
    let logoPx = 360;
    let pxPerUnit = 1.25;
    let originX = 540;
    let originY = 270;
    let dockGeometry: {
      startLeft: number;
      startTop: number;
      startSize: number;
      targetLeft: number;
      targetTop: number;
      targetSize: number;
      hasTarget: boolean;
    } | null = null;

    const syncViewport = () => {
      viewW = Math.max(window.innerWidth || 1440, 320);
      viewH = Math.max(window.innerHeight || 900, 320);
      // Keep vector SVG native Retina sharp while capping WebGL optical glow buffer for locked 120fps on iGPUs
      const glScale = Math.min(window.devicePixelRatio || 1, 1.25, 1600 / viewW);
      glCanvas.width = Math.max(320, Math.round(viewW * glScale));
      glCanvas.height = Math.max(240, Math.round(viewH * glScale));

      logoPx = Math.min(440, Math.max(230, Math.min(viewW, viewH) * 0.52));
      pxPerUnit = logoPx / 288;
      originX = viewW * 0.5 - 144 * pxPerUnit;
      originY = viewH * 0.5 - 144 * pxPerUnit;

      const svgSize = 256 * pxPerUnit;
      logoSvg.style.width = `${svgSize.toFixed(2)}px`;
      logoSvg.style.height = `${svgSize.toFixed(2)}px`;
      logoSvg.style.transform = `translate3d(${(originX + RIBBON_SHIFT_X * pxPerUnit).toFixed(2)}px, ${(originY + RIBBON_SHIFT_Y * pxPerUnit).toFixed(2)}px, 0)`;

      if (dockGeometry) {
        const targetEl = document.querySelector<SVGSVGElement>("[data-brand-logo-mark]");
        const rect = targetEl?.getBoundingClientRect();
        if (rect && rect.width > 0 && rect.height > 0) {
          dockGeometry.targetLeft = rect.left;
          dockGeometry.targetTop = rect.top;
          dockGeometry.targetSize = rect.width;
          dockGeometry.hasTarget = true;
        }
      }
    };

    syncViewport();

    let staticShown = false;
    let introSettledNotified = false;
    const notifyIntroSettled = () => {
      if (introSettledNotified) return;
      introSettledNotified = true;
      onIntroSettledRef.current?.();
    };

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
      notifyIntroSettled();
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
      glCanvas.getContext("webgl", {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: "high-performance",
      }) ??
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

    if (!gl || !program) {
      showCrispStaticLogo();
      notifyIntroSettled();
    }

    const uRes = gl && program ? gl.getUniformLocation(program, "u_res") : null;
    const uCssPerPx = gl && program ? gl.getUniformLocation(program, "u_cssPerPx") : null;
    const uOrigin = gl && program ? gl.getUniformLocation(program, "u_origin") : null;
    const uPxPerUnit = gl && program ? gl.getUniformLocation(program, "u_pxPerUnit") : null;
    const uTime = gl && program ? gl.getUniformLocation(program, "u_time") : null;
    const uBloomFade = gl && program ? gl.getUniformLocation(program, "u_bloomFade") : null;
    const uBAlpha = gl && program ? gl.getUniformLocation(program, "u_bAlpha") : null;
    const uMoldProgress = gl && program ? gl.getUniformLocation(program, "u_moldProgress") : null;
    const uBBox0 = gl && program ? gl.getUniformLocation(program, "u_bBox0") : null;
    const uBBox1 = gl && program ? gl.getUniformLocation(program, "u_bBox1") : null;
    const uBBox2 = gl && program ? gl.getUniformLocation(program, "u_bBox2") : null;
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
    const beamBoxes: [number, number, number, number][] = [
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ];
    const headDirs: [number, number][] = [
      [1, 0],
      [1, 0],
      [1, 0],
    ];
    const beamAlphas = [0, 0, 0];
    const beamMold = [0, 0, 0];
    // 0 = hidden, 1 = pouring, 2 = solid (avoids redundant DOM attribute writes on idle ribbons)
    const ribbonMode = [0, 0, 0];

    const sampleStreamPath = (
      prof: StreamProfile,
      vbW: number,
      vbH: number,
      s: number,
    ): Pt => {
      const geom = RIBBON_GEOMS[prof.targetIdx];
      if (s <= 0.28) {
        const tCut = lerp(prof.cutStartT, prof.detachT, s / 0.28);
        return evalYCutPoint(prof.cutIdx, tCut, vbW, vbH);
      }
      if (s <= 0.62) {
        const u = (s - 0.28) / 0.34;
        const p0 = evalYCutPoint(prof.cutIdx, prof.detachT, vbW, vbH);
        const [tx, ty] = evalYCutInwardTangent(prof.cutIdx, prof.detachT, vbW, vbH);
        const pEntry = geom.p0;
        const [etx, ety] = getRibbonEntryTangent(geom);

        const dist = Math.hypot(pEntry[0] - p0[0], pEntry[1] - p0[1]);
        const h1 = Math.min(195, Math.max(32, dist * prof.outFactor));
        const h2 = Math.min(195, Math.max(32, dist * prof.inFactor));

        const c1: Pt = [p0[0] + tx * h1, p0[1] + ty * h1];
        const c2: Pt = [pEntry[0] - etx * h2, pEntry[1] - ety * h2];
        return evalCubic(p0, c1, c2, pEntry, u);
      }
      return sampleRibbonPoint(geom, (s - 0.62) / 0.38);
    };

    let lastNow: number | null = null;
    let simMs = 0;
    let readyFrames = 0;
    let dockActive = false;
    let dockSimMs = 0;
    let rafId = 0;

    const renderIntro = (p: number, elapsedSec: number) => {
      const vbW = viewW / pxPerUnit;
      const vbH = viewH / pxPerUnit;

      const streamGlobal = clamp01((p - 0.02) / 0.85);
      const bloomFade = 1 - easeInOutCubic(clamp01((p - 0.86) / 0.13));

      for (let i = 0; i < 3; i++) {
        const prof = profiles[i];
        const localT = clamp01((streamGlobal - prof.delay) / (1 - 0.075));
        const headS = easeInOutCubic(localT);
        const tailWindow = lerp(0.46, 0.09, localT * localT);
        const tailS = clamp01(headS - tailWindow);

        const arr = beamArrays[i];
        let minX = 1e9;
        let minY = 1e9;
        let maxX = -1e9;
        let maxY = -1e9;

        for (let k = 0; k < BEAM_PTS; k++) {
          const s = lerp(tailS, headS, k / (BEAM_PTS - 1));
          const pt = sampleStreamPath(prof, vbW, vbH, s);
          const x = pt[0];
          const y = pt[1];
          arr[k * 2] = x;
          arr[k * 2 + 1] = y;
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }

        const boxPad = 132;
        beamBoxes[i][0] = minX - boxPad;
        beamBoxes[i][1] = minY - boxPad;
        beamBoxes[i][2] = maxX + boxPad;
        beamBoxes[i][3] = maxY + boxPad;

        const hx = arr[(BEAM_PTS - 1) * 2] - arr[(BEAM_PTS - 2) * 2];
        const hy = arr[(BEAM_PTS - 1) * 2 + 1] - arr[(BEAM_PTS - 2) * 2 + 1];
        const hLen = Math.hypot(hx, hy) || 1;
        headDirs[i][0] = hx / hLen;
        headDirs[i][1] = hy / hLen;

        const birth = easeOutCubic(clamp01(localT / 0.15));
        const merge = 1 - easeInOutCubic(clamp01((localT - 0.88) / 0.12));
        beamAlphas[i] = localT > 0.005 ? birth * merge : 0;
        beamMold[i] = easeInOutCubic(clamp01((headS - 0.58) / 0.3));

        // Update SVG ribbon DOM only on active transitions/pours
        const target = prof.targetIdx;
        const pourEl = pourPathRefs.current[target];
        const solidEl = solidPathRefs.current[target];
        if (headS <= 0.62) {
          if (ribbonMode[target] !== 0) {
            ribbonMode[target] = 0;
            if (pourEl) {
              pourEl.setAttribute("opacity", "0");
              pourEl.setAttribute("stroke-dashoffset", String(RIBBON_LEN));
            }
            if (solidEl) solidEl.setAttribute("opacity", "0");
          }
        } else {
          const pourU = clamp01((headS - 0.62) / 0.38);
          if (pourU >= 0.995) {
            if (ribbonMode[target] !== 2) {
              ribbonMode[target] = 2;
              if (solidEl) solidEl.setAttribute("opacity", "1");
              if (pourEl) pourEl.setAttribute("opacity", "0");
            }
          } else {
            if (ribbonMode[target] !== 1) {
              ribbonMode[target] = 1;
              if (solidEl) solidEl.setAttribute("opacity", "0");
              if (pourEl) pourEl.setAttribute("opacity", "1");
            }
            if (pourEl) {
              pourEl.setAttribute("stroke-dashoffset", (RIBBON_LEN * (1 - pourU)).toFixed(1));
            }
          }
        }
      }

      if (gl && program) {
        gl.viewport(0, 0, glCanvas.width, glCanvas.height);
        gl.useProgram(program);
        gl.uniform2f(uRes, glCanvas.width, glCanvas.height);
        gl.uniform2f(uCssPerPx, viewW / glCanvas.width, viewH / glCanvas.height);
        gl.uniform2f(uOrigin, originX, originY);
        gl.uniform1f(uPxPerUnit, pxPerUnit);
        gl.uniform1f(uTime, elapsedSec);
        gl.uniform1f(uBloomFade, bloomFade);
        gl.uniform3f(uBAlpha, beamAlphas[0], beamAlphas[1], beamAlphas[2]);
        gl.uniform3f(uMoldProgress, beamMold[0], beamMold[1], beamMold[2]);
        gl.uniform4f(uBBox0, beamBoxes[0][0], beamBoxes[0][1], beamBoxes[0][2], beamBoxes[0][3]);
        gl.uniform4f(uBBox1, beamBoxes[1][0], beamBoxes[1][1], beamBoxes[1][2], beamBoxes[1][3]);
        gl.uniform4f(uBBox2, beamBoxes[2][0], beamBoxes[2][1], beamBoxes[2][2], beamBoxes[2][3]);
        gl.uniform2fv(uB0, beamArrays[0]);
        gl.uniform2fv(uB1, beamArrays[1]);
        gl.uniform2fv(uB2, beamArrays[2]);
        gl.uniform2f(uHDir0, headDirs[0][0], headDirs[0][1]);
        gl.uniform2f(uHDir1, headDirs[1][0], headDirs[1][1]);
        gl.uniform2f(uHDir2, headDirs[2][0], headDirs[2][1]);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
    };

    const startDocking = () => {
      dockActive = true;
      dockSimMs = 0;
      const startLeft = originX + RIBBON_SHIFT_X * pxPerUnit;
      const startTop = originY + RIBBON_SHIFT_Y * pxPerUnit;
      const startSize = 256 * pxPerUnit;

      // Measure target header mark ONCE (no forced layout reflow per frame during flight)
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
      // Clamped delta accumulator eliminates first-frame GPU compile jumps and GC spikes
      const dt = lastNow === null ? 0 : Math.min(Math.max(now - lastNow, 0), 34);
      lastNow = now;

      if (!dockActive) {
        if (simMs < INTRO_MS) {
          simMs += dt;
          const p = clamp01(simMs / INTRO_MS);
          renderIntro(p, simMs / 1000);
        } else {
          showCrispStaticLogo();
          notifyIntroSettled();
          if (appReadyRef.current) {
            // Let newly mounted App/Hero paint 2 clean frames behind the black backdrop so docking starts lag-free
            readyFrames += 1;
            if (readyFrames >= 2) {
              startDocking();
            }
          }
        }
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      dockSimMs += dt;
      const rawDock = clamp01(dockSimMs / DOCK_MS);
      const moveT = easeInOutQuart(rawDock);
      const fadeBg = 1 - easeInOutCubic(clamp01(rawDock / 0.66));

      if (backdropRef.current) {
        backdropRef.current.style.opacity = fadeBg.toFixed(3);
      }

      if (dockGeometry && flyerRef.current) {
        if (dockGeometry.hasTarget) {
          const arcLift = Math.sin(moveT * Math.PI) * -10;
          const x = lerp(dockGeometry.startLeft, dockGeometry.targetLeft, moveT);
          const y = lerp(dockGeometry.startTop, dockGeometry.targetTop, moveT) + arcLift;
          const s = lerp(1, dockGeometry.targetSize / dockGeometry.startSize, moveT);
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

    // Warm up WebGL pipeline before starting the animation clock
    renderIntro(0, 0);
    if (gl) gl.flush();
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
        className="absolute inset-0 bg-black will-change-[opacity]"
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
        className="pointer-events-none relative block h-full w-full mix-blend-screen"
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
