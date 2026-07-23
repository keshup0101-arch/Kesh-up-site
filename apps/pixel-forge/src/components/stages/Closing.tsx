import { useEffect, useState } from 'react';
import { Mail, Github, Twitter, Gamepad2, ArrowUp } from 'lucide-react';
import { STUDIO } from '@/constants';

interface ClosingProps {
  sectionProgress: number;
  reducedMotion: boolean;
}

const GAMEPLAY_URL = 'https://i.imgur.com/RSllAXz.jpeg';

/**
 * Closing section: the compiled final scene image as the pipeline result,
 * followed by studio contact info.
 */
export function Closing({ sectionProgress, reducedMotion }: ClosingProps) {
  const [showContact, setShowContact] = useState(false);

  useEffect(() => {
    if (sectionProgress > 0.3) setShowContact(true);
  }, [sectionProgress]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <section
      data-stage-id="closing"
      className="relative min-h-screen w-full bg-code-bg flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Compiled gameplay reveal */}
      <div className="w-full max-w-4xl mx-auto px-4 pt-24">
        <div className="text-center mb-6">
          <div className="font-mono text-[10px] text-brand-300/50 uppercase tracking-widest mb-2">
            Compilation Complete
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-2">
            {STUDIO.gameName}
          </h2>
          <p className="font-mono text-xs text-white/40 max-w-md mx-auto">
            This is what emerges from the process. Art, animation, code, and sound — compiled into a single living world.
          </p>
        </div>

        {/* Gameplay preview image */}
        <div className="relative">
          {!reducedMotion && (
            <div
              className="absolute inset-0 -z-10 rounded-lg bg-brand-300/25 blur-3xl animate-glow-pulse"
              aria-hidden="true"
            />
          )}
          <div className="relative w-full aspect-[16/9] bg-code-bg border border-brand-300/20 rounded-lg overflow-hidden transition-transform duration-700 hover:scale-[1.015]">
            <img
              src={GAMEPLAY_URL}
              alt="Compiled gameplay preview of Aetherbound"
              className="w-full h-full object-cover"
              draggable={false}
            />
            {/* Color grading overlay — brand accent thread */}
            <div className="absolute inset-0 bg-brand-300/5 mix-blend-soft-light pointer-events-none" />
            <div className="absolute top-2 left-3 font-mono text-[9px] text-brand-300/60 uppercase tracking-widest z-10">
              {STUDIO.gameName} — gameplay preview
            </div>
            <div className="absolute top-2 right-3 flex items-center gap-1 z-10">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-300 animate-pulse" />
              <span className="font-mono text-[9px] text-brand-300/60 uppercase">running</span>
            </div>
          </div>
        </div>
      </div>

      {/* Contact section */}
      <div
        className={`w-full max-w-3xl mx-auto px-4 py-16 transition-all duration-700 ${
          showContact ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="border-t border-white/10 pt-12">
          <h3 className="font-display text-2xl md:text-3xl font-bold text-white text-center mb-4">
            {STUDIO.name}
          </h3>
          <p className="font-mono text-sm text-white/50 text-center max-w-lg mx-auto mb-8">
            {STUDIO.description}
          </p>

          {/* Contact links */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
            <a
              href={`mailto:${STUDIO.email}`}
              className="flex items-center gap-2 px-5 py-3 bg-brand-300/10 border border-brand-300/30 rounded-lg text-brand-300 font-mono text-sm hover:bg-brand-300/20 transition-all"
            >
              <Mail size={16} />
              {STUDIO.email}
            </a>
            <a
              href="#"
              className="flex items-center gap-2 px-5 py-3 bg-white/5 border border-white/10 rounded-lg text-white/60 font-mono text-sm hover:bg-white/10 transition-all"
              aria-label="GitHub"
            >
              <Github size={16} />
              {STUDIO.socials[1].handle}
            </a>
            <a
              href="#"
              className="flex items-center gap-2 px-5 py-3 bg-white/5 border border-white/10 rounded-lg text-white/60 font-mono text-sm hover:bg-white/10 transition-all"
              aria-label="Twitter"
            >
              <Twitter size={16} />
              {STUDIO.socials[0].handle}
            </a>
            <a
              href="#"
              className="flex items-center gap-2 px-5 py-3 bg-white/5 border border-white/10 rounded-lg text-white/60 font-mono text-sm hover:bg-white/10 transition-all"
              aria-label="itch.io"
            >
              <Gamepad2 size={16} />
              {STUDIO.socials[2].handle}
            </a>
          </div>

          {/* Pipeline summary */}
          <div className="flex items-center justify-center gap-2 mb-8">
            {['Concept', 'Model', 'Anim', 'Code', 'Sound'].map((label, i) => (
              <div key={label} className="flex items-center gap-2">
                <span className="font-mono text-[9px] text-white/30 uppercase tracking-widest">
                  {label}
                </span>
                {i < 4 && <span className="text-brand-300/30 text-xs">→</span>}
              </div>
            ))}
          </div>

          {/* Back to top */}
          <div className="flex flex-col items-center gap-3">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 font-mono text-[10px] text-white/30 hover:text-brand-300 transition-colors uppercase tracking-widest"
            >
              <ArrowUp size={14} />
              Back to pipeline start
            </button>
            <p className="font-mono text-[9px] text-white/20">
              © 2026 {STUDIO.name}. All disciplines forged in-house.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
