import { useEffect, useRef, useState } from 'react';
import { useLight } from '@/light/TimeContext';
import { Volume2, VolumeX } from 'lucide-react';

/**
 * Ambient, procedural soundscape via the Web Audio API — no copyrighted
 * audio assets. Gentle evolving pads + soft noise textures whose timbre
 * shifts with the time of day (brighter/more energy in the morning, warm
 * acoustic in the afternoon, intimate & minimal at night).
 *
 * Browsers block autoplay until a user gesture, so audio only starts after
 * the visitor clicks the sound toggle. A soft "interacción inicial" hint
 * is shown until then.
 */
export default function AmbientAudio() {
  const { phase } = useLight();
  const [enabled, setEnabled] = useState(false);
  const [hinted, setHinted] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const nodesRef = useRef<{
    oscA?: OscillatorNode;
    oscB?: OscillatorNode;
    oscC?: OscillatorNode;
    lfo?: OscillatorNode;
    lfoGain?: GainNode;
    noise?: AudioBufferSourceNode;
    noiseGain?: GainNode;
    padGain?: GainNode;
    padFilter?: BiquadFilterNode;
  }>({});
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  // Build the audio graph once when first enabled.
  const start = () => {
    if (ctxRef.current) {
      void ctxRef.current.resume();
      setEnabled(true);
      return;
    }
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    const ctx = new AC();
    ctxRef.current = ctx;

    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    masterRef.current = master;

    // ---- pad: three detuned oscillators through a lowpass ----
    const padGain = ctx.createGain();
    padGain.gain.value = 0.5;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 900;
    filter.Q.value = 0.6;
    padGain.connect(filter);
    filter.connect(master);

    const oscA = ctx.createOscillator();
    oscA.type = 'sine';
    oscA.frequency.value = 146.83; // D3
    const oscB = ctx.createOscillator();
    oscB.type = 'sine';
    oscB.frequency.value = 220.0; // A3
    const oscC = ctx.createOscillator();
    oscC.type = 'triangle';
    oscC.frequency.value = 293.66; // D4
    oscA.connect(padGain);
    oscB.connect(padGain);
    oscC.connect(padGain);
    oscA.start();
    oscB.start();
    oscC.start();

    // slow shimmer on the pad gain
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.12;
    lfo.connect(lfoGain);
    lfoGain.connect(padGain.gain);
    lfo.start();

    // ---- soft noise bed (room murmur / steam texture) ----
    const bufferSize = 2 * ctx.sampleRate;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.5;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.value = 600;
    noiseFilter.Q.value = 0.4;
    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.04;
    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(master);
    noise.start();

    nodesRef.current = { oscA, oscB, oscC, lfo, lfoGain, noise, noiseGain, padGain, padFilter: filter };

    // fade in
    master.gain.setValueAtTime(0, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0.32, ctx.currentTime + 3);

    setEnabled(true);
    setHinted(false);
  };

  const stop = () => {
    const ctx = ctxRef.current;
    const master = masterRef.current;
    if (ctx && master) {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.2);
    }
    setEnabled(false);
  };

  const toggle = () => (enabled ? stop() : start());

  // Adapt timbre to the current phase.
  useEffect(() => {
    const ctx = ctxRef.current;
    if (!ctx) return;
    const n = nodesRef.current;
    const now = ctx.currentTime;
    const ramp = 4; // seconds — smooth, never abrupt

    const profile = {
      mañana: { root: 146.83, third: 220.0, fifth: 293.66, cut: 1100, noise: 0.05, pad: 0.5 },
      mediodia: { root: 164.81, third: 246.94, fifth: 329.63, cut: 1300, noise: 0.06, pad: 0.55 },
      tarde: { root: 130.81, third: 196.0, fifth: 261.63, cut: 760, noise: 0.04, pad: 0.6 },
      atardecer: { root: 116.54, third: 174.61, fifth: 233.08, cut: 600, noise: 0.035, pad: 0.62 },
      noche: { root: 98.0, third: 146.83, fifth: 196.0, cut: 420, noise: 0.025, pad: 0.5 },
    }[phaseRef.current];

    n.oscA?.frequency.linearRampToValueAtTime(profile.root, now + ramp);
    n.oscB?.frequency.linearRampToValueAtTime(profile.third, now + ramp);
    n.oscC?.frequency.linearRampToValueAtTime(profile.fifth, now + ramp);
    n.padGain?.gain.linearRampToValueAtTime(profile.pad, now + ramp);
    n.noiseGain?.gain.linearRampToValueAtTime(profile.noise, now + ramp);
    n.padFilter?.frequency.linearRampToValueAtTime(profile.cut, now + ramp);
  }, [phase]);

  // dismiss hint after a while
  useEffect(() => {
    if (hinted) {
      const id = window.setTimeout(() => setHinted(false), 9000);
      return () => window.clearTimeout(id);
    }
  }, [hinted]);

  return (
    <>
      <button
        onClick={toggle}
        onMouseEnter={() => !enabled && setHinted(true)}
        aria-label={enabled ? 'Silenciar ambiente' : 'Encender ambiente sonoro'}
        className="fixed bottom-5 left-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-[color:var(--fg)]/25 bg-[color:var(--bg)]/45 backdrop-blur-md text-[color:var(--fg)]/80 shadow-lg transition hover:text-[color:var(--fg)] hover:border-[color:var(--fg)]/45"
      >
        {enabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
      </button>
      {hinted && !enabled && (
        <div className="fixed bottom-5 left-20 z-50 max-w-[200px] rounded-lg border border-[color:var(--fg)]/20 bg-[color:var(--bg)]/70 px-3 py-2 font-display text-[12px] leading-snug text-[color:var(--fg)]/80 backdrop-blur-md shadow-lg">
          Pulsa para oír el ambiente de la cafetería.
        </div>
      )}
    </>
  );
}
