import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';

/**
 * Pan & Tinta — global light & time engine.
 *
 * A single `progress` value in [0,1) drives the whole atmosphere:
 *   0.00 -> Mañana      (cold clear morning light)
 *   0.25 -> Mediodía    (flat neutral noon)
 *   0.50 -> Tarde       (warm golden afternoon)
 *   0.75 -> Atardecer   (sunset, long shadows)
 *   ~0.92 -> Noche      (candlelight, intimate)
 *
 * Everything visual derives from `light`, an interpolated snapshot of the
 * current sky/window/shadow/grain state. Components consume `light` and the
 * scene reacts coherently.
 */

export type PhaseName = 'mañana' | 'mediodia' | 'tarde' | 'atardecer' | 'noche';

type LightKey =
  | 'overlayRgba'      // scene-wide color wash (blend: multiply)
  | 'veilRgba'         // soft additive warmth (blend: soft-light)
  | 'shaftRgba'        // the sunlight beam colour
  | 'shaftX'           // beam horizontal anchor 0..1 (left→right)
  | 'shaftAngle'       // beam skew angle in deg
  | 'shaftOpacity'     // 0..1
  | 'shadowAngle'      // projected shadow direction in deg
  | 'shadowLength'     // px, on a 100vh stage
  | 'shadowBlur'       // px
  | 'shadowRgba'       // shadow colour
  | 'vignetteOpacity'  // 0..1
  | 'grainOpacity'     // 0..1
  | 'bgHex'            // page background base
  | 'fgHex'            // page foreground base
  | 'windowGlowRgba'   // ambient window halo
  | 'starOpacity'      // 0..1 night specks / warm lights
  | 'paperTintRgba'    // tint applied to paper cards
  | 'steamOpacity'     // 0..1 visibility multiplier for steam
  | 'steamTintRgba'
  | 'nightGlow';   // steam colour

type LightState = Record<LightKey, number | string>;

/** Five anchor states. `progress` interpolates between them with easing. */
const PHASES: { name: PhaseName; t: number; state: LightState }[] = [
  {
    name: 'mañana',
    t: 0.0,
    state: {
      overlayRgba: 'rgba(180,205,225,0.16)',
      veilRgba: 'rgba(210,225,240,0.05)',
      shaftRgba: 'rgba(220,232,245,0.55)',
      shaftX: 0.22,
      shaftAngle: -14,
      shaftOpacity: 0.5,
      shadowAngle: -78,
      shadowLength: 26,
      shadowBlur: 18,
      shadowRgba: 'rgba(120,140,160,0.30)',
      vignetteOpacity: 0.28,
      grainOpacity: 0.05,
      bgHex: '#ece4d6',
      fgHex: '#2b2616',
      windowGlowRgba: 'rgba(200,222,240,0.22)',
      starOpacity: 0,
      paperTintRgba: 'rgba(190,210,225,0.10)',
      steamOpacity: 0.55,
      steamTintRgba: 'rgba(230,235,240,0.6)',
      nightGlow: 0.0,
    },
  },
  {
    name: 'mediodia',
    t: 0.25,
    state: {
      overlayRgba: 'rgba(255,250,240,0.03)',
      veilRgba: 'rgba(255,250,240,0.04)',
      shaftRgba: 'rgba(255,252,240,0.42)',
      shaftX: 0.5,
      shaftAngle: 0,
      shaftOpacity: 0.34,
      shadowAngle: -90,
      shadowLength: 14,
      shadowBlur: 22,
      shadowRgba: 'rgba(120,100,80,0.18)',
      vignetteOpacity: 0.18,
      grainOpacity: 0.04,
      bgHex: '#f3ece0',
      fgHex: '#33291c',
      windowGlowRgba: 'rgba(255,250,235,0.18)',
      starOpacity: 0,
      paperTintRgba: 'rgba(255,250,240,0.04)',
      steamOpacity: 0.5,
      steamTintRgba: 'rgba(235,232,225,0.55)',
      nightGlow: 0.0,
    },
  },
  {
    name: 'tarde',
    t: 0.5,
    state: {
      overlayRgba: 'rgba(255,200,120,0.14)',
      veilRgba: 'rgba(255,190,110,0.08)',
      shaftRgba: 'rgba(255,205,130,0.6)',
      shaftX: 0.66,
      shaftAngle: 16,
      shaftOpacity: 0.62,
      shadowAngle: -58,
      shadowLength: 46,
      shadowBlur: 16,
      shadowRgba: 'rgba(120,70,30,0.34)',
      vignetteOpacity: 0.32,
      grainOpacity: 0.06,
      bgHex: '#e8d8bd',
      fgHex: '#3a2a16',
      windowGlowRgba: 'rgba(255,195,120,0.26)',
      starOpacity: 0,
      paperTintRgba: 'rgba(255,205,130,0.12)',
      steamOpacity: 0.7,
      steamTintRgba: 'rgba(255,225,180,0.55)',
      nightGlow: 0.0,
    },
  },
  {
    name: 'atardecer',
    t: 0.75,
    state: {
      overlayRgba: 'rgba(255,130,90,0.22)',
      veilRgba: 'rgba(255,120,140,0.10)',
      shaftRgba: 'rgba(255,150,110,0.66)',
      shaftX: 0.8,
      shaftAngle: 30,
      shaftOpacity: 0.7,
      shadowAngle: -38,
      shadowLength: 78,
      shadowBlur: 14,
      shadowRgba: 'rgba(110,40,30,0.40)',
      vignetteOpacity: 0.42,
      grainOpacity: 0.08,
      bgHex: '#d9b58c',
      fgHex: '#3d2210',
      windowGlowRgba: 'rgba(255,140,100,0.34)',
      starOpacity: 0.12,
      paperTintRgba: 'rgba(255,150,110,0.16)',
      steamOpacity: 0.8,
      steamTintRgba: 'rgba(255,210,170,0.6)',
      nightGlow: 0.0,
    },
  },
  {
    name: 'noche',
    t: 1.0,
    state: {
      overlayRgba: 'rgba(20,16,26,0.42)',
      veilRgba: 'rgba(255,170,90,0.09)',
      shaftRgba: 'rgba(255,180,100,0.0)',
      shaftX: 0.9,
      shaftAngle: 36,
      shaftOpacity: 0.0,
      shadowAngle: -28,
      shadowLength: 90,
      shadowBlur: 22,
      shadowRgba: 'rgba(10,6,12,0.66)',
      vignetteOpacity: 0.62,
      grainOpacity: 0.1,
      bgHex: '#241a14',
      fgHex: '#e9d9bf',
      windowGlowRgba: 'rgba(255,170,90,0.30)',
      starOpacity: 0.9,
      paperTintRgba: 'rgba(255,170,90,0.10)',
      steamOpacity: 0.62,
      steamTintRgba: 'rgba(255,205,150,0.5)',
      nightGlow: 1.0,
    },
  },
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeInOut = (t: number) => t * t * (3 - 2 * t);

/** Parse 'rgba(r,g,b,a)' into [r,g,b,a] numbers. */
function parseRgba(s: string): [number, number, number, number] {
  const m = s.match(/rgba?\(([^)]+)\)/);
  if (!m) return [0, 0, 0, 1];
  const parts = m[1].split(',').map((p) => parseFloat(p.trim()));
  return [parts[0], parts[1], parts[2], parts[3] ?? 1];
}

function lerpRgba(a: string, b: string, t: number): string {
  const [r1, g1, b1, a1] = parseRgba(a);
  const [r2, g2, b2, a2] = parseRgba(b);
  const r = Math.round(lerp(r1, r2, t));
  const g = Math.round(lerp(g1, g2, t));
  const bl = Math.round(lerp(b1, b2, t));
  const al = +(lerp(a1, a2, t)).toFixed(3);
  return `rgba(${r},${g},${bl},${al})`;
}

function lerpHex(a: string, b: string, t: number): string {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  const out = pa.map((v, i) => Math.round(lerp(v, pb[i], t)).toString(16).padStart(2, '0'));
  return `#${out.join('')}`;
}

function computeLight(progress: number): LightState {
  const p = ((progress % 1) + 1) % 1;
  let prev = PHASES[PHASES.length - 1];
  let next = PHASES[0];
  for (let i = 0; i < PHASES.length; i++) {
    const a = PHASES[i];
    const b = PHASES[(i + 1) % PHASES.length];
    const aT = a.t;
    const bT = b.t === 0 ? 1 : b.t;
    if (p >= aT && p < bT) {
      prev = a;
      next = b;
      break;
    }
  }
  const span = (next.t === 0 ? 1 : next.t) - prev.t || 1;
  const localT = easeInOut(clamp01((p - prev.t) / span));

  const out: LightState = {} as LightState;
  (Object.keys(prev.state) as LightKey[]).forEach((k) => {
    const a = prev.state[k];
    const b = next.state[k];
    if (typeof a === 'string' && typeof b === 'string') {
      out[k] = a.startsWith('#') ? lerpHex(a, b, localT) : lerpRgba(a, b, localT);
    } else {
      out[k] = lerp(a as number, b as number, localT);
    }
  });
  return out;
}

export function phaseNameAt(progress: number): PhaseName {
  const p = ((progress % 1) + 1) % 1;
  if (p < 0.12) return 'mañana';
  if (p < 0.37) return 'mediodia';
  if (p < 0.62) return 'tarde';
  if (p < 0.88) return 'atardecer';
  return 'noche';
}

export function phaseLabel(name: PhaseName): string {
  return {
    mañana: 'Mañana',
    mediodia: 'Mediodía',
    tarde: 'Tarde',
    atardecer: 'Atardecer',
    noche: 'Noche',
  }[name];
}

export type LightSnapshot = {
  progress: number;
  phase: PhaseName;
  phaseLabel: string;
  manual: boolean;
  state: LightState;
  setProgress: (p: number, manual?: boolean) => void;
  nudgeProgress: (delta: number) => void;
  resumeAuto: () => void;
};

const LightContext = createContext<LightSnapshot | null>(null);

/** Full day cycle in ms (auto background drift). */
const CYCLE_MS = 210_000; // ~3.5 min
const AUTO_FPS = 30;

export function LightProvider({ children }: { children: ReactNode }) {
  const [progress, setProgressState] = useState(0.18);
  const [manual, setManual] = useState(false);
  const rafRef = useRef<number | null>(null);
  const resumeTimerRef = useRef<number | null>(null);
  const manualRef = useRef(manual);
  manualRef.current = manual;

  // Auto drift loop. Advances progress slowly when not in manual mode.
  useEffect(() => {
    let last = performance.now();
    const step = (now: number) => {
      const dt = now - last;
      last = now;
      if (!manualRef.current) {
        setProgressState((p) => (p + dt / CYCLE_MS) % 1);
      }
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Throttle re-render of the snapshot so the auto loop paints smoothly.
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => (t + 1) % 1_000_000), 1000 / AUTO_FPS);
    return () => window.clearInterval(id);
  }, []);
  void tick;

  const stateRef = useRef<LightState>(computeLight(progress));
  stateRef.current = computeLight(progress);

  // Push CSS variables to :root so the whole document reacts coherently.
  useEffect(() => {
    const vars = lightToCssVars(stateRef.current);
    const root = document.documentElement;
    Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));
  });

  const setProgress = (p: number, isManual?: boolean) => {
    const clamped = ((p % 1) + 1) % 1;
    setProgressState(clamped);
    if (isManual) {
      setManual(true);
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = window.setTimeout(
        () => setManual(false),
        120_000,
      );
    }
  };

  const nudgeProgress = (delta: number) => setProgress(progress + delta);

  const resumeAuto = () => {
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    setManual(false);
  };

  const snapshot: LightSnapshot = {
    progress,
    phase: phaseNameAt(progress),
    phaseLabel: phaseLabel(phaseNameAt(progress)),
    manual,
    state: stateRef.current,
    setProgress,
    nudgeProgress,
    resumeAuto,
  };

  return <LightContext.Provider value={snapshot}>{children}</LightContext.Provider>;
}

export function useLight(): LightSnapshot {
  const ctx = useContext(LightContext);
  if (!ctx) throw new Error('useLight must be used within LightProvider');
  return ctx;
}

/** Expose raw CSS custom properties derived from the light state, for use in
 *  inline styles and via var() in stylesheets. */
export function lightToCssVars(s: LightState): Record<string, string> {
  return {
    '--overlay': s.overlayRgba as string,
    '--veil': s.veilRgba as string,
    '--shaft': s.shaftRgba as string,
    '--shaft-x': `${(s.shaftX as number) * 100}%`,
    '--shaft-angle': `${s.shaftAngle}deg`,
    '--shaft-opacity': `${s.shaftOpacity}`,
    '--shadow-angle': `${s.shadowAngle}deg`,
    '--shadow-length': `${s.shadowLength}px`,
    '--shadow-blur': `${s.shadowBlur}px`,
    '--shadow-color': s.shadowRgba as string,
    '--vignette': `${s.vignetteOpacity}`,
    '--grain': `${s.grainOpacity}`,
    '--bg': s.bgHex as string,
    '--fg': s.fgHex as string,
    '--window-glow': s.windowGlowRgba as string,
    '--star': `${s.starOpacity}`,
    '--paper-tint': s.paperTintRgba as string,
    '--steam-opacity': `${s.steamOpacity}`,
    '--steam-tint': s.steamTintRgba as string,
    '--night-glow': `${s.nightGlow}`,
  };
}
