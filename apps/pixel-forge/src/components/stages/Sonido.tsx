import { useEffect, useRef, useState } from 'react';

interface SonidoProps {
  sectionProgress: number;
  reducedMotion: boolean;
}

interface SoundSegment {
  id: number;
  label: string;
  note: string;
  freq: number;
  type: OscillatorType;
  duration: number;
  color: string;
}

const SEGMENTS: SoundSegment[] = [
  { id: 0, label: 'Jump', note: 'Needs more weight — add low transient at attack', freq: 220, type: 'square', duration: 0.15, color: '#5eff8b' },
  { id: 1, label: 'Land', note: 'Impact should feel grounded, not boomy', freq: 110, type: 'sine', duration: 0.2, color: '#c47a4a' },
  { id: 2, label: 'Footstep', note: 'Texture: mix gravel crunch with soft cloth', freq: 80, type: 'triangle', duration: 0.08, color: '#a05a3a' },
  { id: 3, label: 'Orb Cast', note: 'Rising shimmer — energy charging up', freq: 440, type: 'sawtooth', duration: 0.3, color: '#5eff8b' },
  { id: 4, label: 'Ambient', note: 'Low drone bed, barely perceptible', freq: 55, type: 'sine', duration: 0.5, color: '#d49a6a' },
  { id: 5, label: 'Collect', note: 'Bright arpeggio — reward feedback', freq: 660, type: 'triangle', duration: 0.12, color: '#5eff8b' },
];

export function Sonido({ sectionProgress, reducedMotion }: SonidoProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const [playingSegment, setPlayingSegment] = useState<number | null>(null);
  const [hoveredSegment, setHoveredSegment] = useState<number | null>(null);
  const rafRef = useRef(0);
  const pulseRef = useRef(0);
  const [showNotes, setShowNotes] = useState(false);

  // Show notes when section enters
  useEffect(() => {
    if (sectionProgress > 0.25) setShowNotes(true);
  }, [sectionProgress]);

  // Draw waveform
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      rafRef.current = requestAnimationFrame(draw);
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      // Ambient pulse
      const pulse = reducedMotion ? 0.1 : 0.05 + Math.sin(Date.now() * 0.001) * 0.03;
      ctx.fillStyle = `rgba(196, 122, 74, ${pulse})`;
      ctx.fillRect(0, 0, w, h);

      // Time markers
      ctx.strokeStyle = 'rgba(255,255,255,0.05)';
      ctx.lineWidth = 1;
      for (let i = 0; i <= 10; i++) {
        const x = (i / 10) * w;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }

      // Draw waveform segments
      const segWidth = w / SEGMENTS.length;
      SEGMENTS.forEach((seg, i) => {
        const x = i * segWidth;
        const isPlaying = playingSegment === seg.id;
        const isHovered = hoveredSegment === seg.id;
        const segPulse = isPlaying ? (reducedMotion ? 1 : 0.6 + Math.sin(Date.now() * 0.01) * 0.4) : 1;

        // Segment background
        ctx.fillStyle = isPlaying
          ? seg.color + '30'
          : isHovered
            ? seg.color + '15'
            : 'rgba(255,255,255,0.02)';
        ctx.fillRect(x + 1, 0, segWidth - 2, h);

        // Waveform shape
        ctx.strokeStyle = seg.color;
        ctx.globalAlpha = (isPlaying ? 1 : isHovered ? 0.8 : 0.4) * segPulse;
        ctx.lineWidth = isPlaying ? 2 : 1.5;
        ctx.beginPath();
        const samples = 60;
        for (let s = 0; s < samples; s++) {
          const sx = x + (s / samples) * segWidth;
          const phase = (s / samples) * Math.PI * 4 * (seg.freq / 200);
          const amp = Math.sin(phase) * (h * 0.3) * (1 - s / samples) * (isPlaying ? 1.2 : 0.7);
          const noise = (Math.random() - 0.5) * 4;
          const sy = h / 2 + amp + noise;
          if (s === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
        ctx.globalAlpha = 1;

        // Segment divider
        if (i > 0) {
          ctx.strokeStyle = 'rgba(255,255,255,0.08)';
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, h);
          ctx.stroke();
        }

        // Label
        ctx.fillStyle = isPlaying ? seg.color : 'rgba(255,255,255,0.3)';
        ctx.font = '9px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(seg.label, x + segWidth / 2, h - 8);
      });

      // Center line
      ctx.strokeStyle = 'rgba(255,255,255,0.1)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.stroke();
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [playingSegment, hoveredSegment, reducedMotion]);

  const ensureAudio = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    }
    return audioCtxRef.current;
  };

  const playSegment = (seg: SoundSegment) => {
    const ctx = ensureAudio();
    if (ctx.state === 'suspended') ctx.resume();

    setPlayingSegment(seg.id);

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = seg.type;
    osc.frequency.setValueAtTime(seg.freq, ctx.currentTime);
    // Frequency sweep for some segments
    if (seg.label === 'Jump' || seg.label === 'Orb Cast') {
      osc.frequency.exponentialRampToValueAtTime(seg.freq * 2, ctx.currentTime + seg.duration * 0.8);
    }

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2000, ctx.currentTime);

    // Envelope
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + seg.duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + seg.duration);

    setTimeout(() => setPlayingSegment(null), seg.duration * 1000);
  };

  return (
    <section
      data-stage-id="sound"
      className="relative min-h-screen w-full sound-ambient bg-sound-bg flex flex-col items-center justify-center overflow-hidden py-20"
    >
      {/* Stage label */}
      <div className="absolute top-8 left-8 md:top-12 md:left-12 z-10">
        <div className="font-mono text-[10px] text-sound-warm/50 uppercase tracking-widest">
          Stage 05
        </div>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-sound-warm mt-1">
          Sonido
        </h2>
        <p className="font-mono text-xs text-sound-warm/60 mt-1 max-w-xs">
          The breath of the world
        </p>
      </div>

      <div className="w-full max-w-4xl mx-auto px-4 pt-32">
        <p className="font-mono text-xs text-sound-warm/50 mb-6 text-center">
          Waveform editor — click any segment to preview. Audio is synthesized via Web Audio API (placeholder, replaceable with real assets).
        </p>

        {/* Waveform canvas with background atmosphere image */}
        <div className="relative w-full h-64 bg-sound-surface border border-sound-warm/20 rounded-lg overflow-hidden">
          {/* Background atmosphere image */}
          <img
            src="https://i.imgur.com/To42IPB.jpeg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-35"
            draggable={false}
          />
          <canvas
            ref={canvasRef}
            className="relative w-full h-full cursor-pointer"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const segIdx = Math.floor((x / rect.width) * SEGMENTS.length);
              if (segIdx >= 0 && segIdx < SEGMENTS.length) {
                playSegment(SEGMENTS[segIdx]);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                playSegment(SEGMENTS[0]);
              }
            }}
            tabIndex={0}
            role="button"
            aria-label="Interactive waveform — click to play sound segments"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const segIdx = Math.floor((x / rect.width) * SEGMENTS.length);
              setHoveredSegment(segIdx);
            }}
            onMouseLeave={() => setHoveredSegment(null)}
          />
          {/* Time ruler */}
          <div className="absolute top-0 left-0 right-0 h-5 flex border-b border-sound-warm/10 pointer-events-none">
            {Array.from({ length: 11 }).map((_, i) => (
              <div key={i} className="flex-1 flex items-end justify-start">
                <span className="font-mono text-[7px] text-sound-warm/30 pl-1">
                  {i}s
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Sound design notes */}
        <div className="mt-8">
          <div className="font-mono text-[10px] text-sound-warm/40 uppercase tracking-widest mb-4">
            Sound Design Notes
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {SEGMENTS.map((seg) => (
              <div
                key={seg.id}
                className={`p-3 border rounded transition-all duration-500 ${
                  showNotes ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                } ${
                  playingSegment === seg.id
                    ? 'border-brand-300/50 bg-sound-surface'
                    : 'border-sound-warm/15 bg-sound-surface/50'
                }`}
                style={{ transitionDelay: `${seg.id * 80}ms` }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: seg.color }}
                  />
                  <span className="font-mono text-xs text-sound-warm font-bold">
                    {seg.label}
                  </span>
                  {playingSegment === seg.id && (
                    <span className="ml-auto font-mono text-[8px] text-brand-300 animate-pulse">
                      playing
                    </span>
                  )}
                </div>
                <p className="font-hand text-sm text-sound-warm/70 leading-tight">
                  {seg.note}
                </p>
                <button
                  onClick={() => playSegment(seg)}
                  className="mt-2 font-mono text-[9px] text-sound-warm/40 hover:text-brand-300 transition-colors uppercase tracking-widest"
                >
                  ▶ play
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-[10px] text-sound-warm/40 uppercase tracking-widest animate-pulse-soft">
        scroll to see the result ↓
      </div>
    </section>
  );
}
