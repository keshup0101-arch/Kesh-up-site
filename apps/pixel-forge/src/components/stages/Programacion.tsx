import { useEffect, useRef, useState } from 'react';

interface ProgramacionProps {
  sectionProgress: number;
  reducedMotion: boolean;
}

interface CodeSnippet {
  title: string;
  description: string;
  code: string[];
  demoType: 'jump' | 'particles' | 'collision';
}

const SNIPPETS: CodeSnippet[] = [
  {
    title: 'Jump Physics',
    description: 'Gravity-accelerated vertical movement with variable jump height.',
    code: [
      'const GRAVITY = -980;',
      'const JUMP_VEL = 420;',
      '',
      'function updateJump(entity, dt) {',
      '  entity.vy += GRAVITY * dt;',
      '  entity.y += entity.vy * dt;',
      '',
      '  if (entity.y <= 0) {',
      '    entity.y = 0;',
      '    entity.vy = 0;',
      '    entity.grounded = true;',
      '  }',
      '}',
      '',
      'function jump(entity) {',
      '  if (entity.grounded) {',
      '    entity.vy = JUMP_VEL;',
      '    entity.grounded = false;',
      '  }',
      '}',
    ],
    demoType: 'jump',
  },
  {
    title: 'Particle System',
    description: 'Spawning, updating, and recycling visual particles.',
    code: [
      'class ParticleEmitter {',
      '  constructor(rate, lifetime) {',
      '    this.pool = [];',
      '    this.rate = rate;',
      '    this.life = lifetime;',
      '  }',
      '',
      '  spawn(x, y) {',
      '    const p = this.pool.pop() ?? {};',
      '    p.x = x; p.y = y;',
      '    p.vx = (Math.random() - 0.5) * 200;',
      '    p.vy = -Math.random() * 300;',
      '    p.life = this.life;',
      '    this.active.push(p);',
      '  }',
      '',
      '  update(dt) {',
      '    for (const p of this.active) {',
      '      p.vy += 400 * dt;',
      '      p.x += p.vx * dt;',
      '      p.y += p.vy * dt;',
      '      p.life -= dt;',
      '    }',
      '  }',
      '}',
    ],
    demoType: 'particles',
  },
  {
    title: 'Collision Detection',
    description: 'AABB overlap check with penetration resolution.',
    code: [
      'function checkAABB(a, b) {',
      '  return a.x < b.x + b.w &&',
      '         a.x + a.w > b.x &&',
      '         a.y < b.y + b.h &&',
      '         a.y + a.h > b.y;',
      '}',
      '',
      'function resolveCollision(a, b) {',
      '  const dx = (a.x + a.w/2) - (b.x + b.w/2);',
      '  const dy = (a.y + a.h/2) - (b.y + b.h/2);',
      '  const ox = (a.w + b.w)/2 - Math.abs(dx);',
      '  const oy = (a.h + b.h)/2 - Math.abs(dy);',
      '',
      '  if (ox < oy) {',
      '    a.x += dx > 0 ? ox : -ox;',
      '  } else {',
      '    a.y += dy > 0 ? oy : -oy;',
      '  }',
      '}',
    ],
    demoType: 'collision',
  },
];

// Simple syntax highlighter — returns styled spans
type Token = { text: string; type: 'keyword' | 'string' | 'comment' | 'func' | 'number' | 'plain' };

const KEYWORDS = ['const', 'let', 'var', 'function', 'class', 'if', 'else', 'for', 'of', 'return', 'new', 'this', 'true', 'false', 'null', 'undefined'];

function tokenizeLine(line: string): Token[] {
  const tokens: Token[] = [];
  // Simple regex-based tokenizer
  const regex = /(\/\/.*$)|(`[^`]*`|"[^"]*"|'[^']*')|(\b\d+\.?\d*\b)|([a-zA-Z_$][a-zA-Z0-9_$]*)|(\s+)|([^\w\s])/g;
  let match;
  while ((match = regex.exec(line)) !== null) {
    if (match[1]) tokens.push({ text: match[1], type: 'comment' });
    else if (match[2]) tokens.push({ text: match[2], type: 'string' });
    else if (match[3]) tokens.push({ text: match[3], type: 'number' });
    else if (match[4]) {
      if (KEYWORDS.includes(match[4])) tokens.push({ text: match[4], type: 'keyword' });
      else if (line[regex.lastIndex] === '(') tokens.push({ text: match[4], type: 'func' });
      else tokens.push({ text: match[4], type: 'plain' });
    }
    else if (match[5]) tokens.push({ text: match[5], type: 'plain' });
    else if (match[6]) tokens.push({ text: match[6], type: 'plain' });
  }
  return tokens;
}

const TOKEN_COLORS: Record<Token['type'], string> = {
  keyword: 'text-code-keyword',
  string: 'text-code-string',
  comment: 'text-code-comment italic',
  func: 'text-code-func',
  number: 'text-code-number',
  plain: 'text-white/80',
};

export function Programacion({ sectionProgress, reducedMotion }: ProgramacionProps) {
  const [activeSnippet, setActiveSnippet] = useState(0);
  const [typedLines, setTypedLines] = useState<string[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const hasTypedRef = useRef(false);

  const snippet = SNIPPETS[activeSnippet];

  // Typewriter effect when section enters viewport or snippet changes
  useEffect(() => {
    if (sectionProgress < 0.15) return;

    if (reducedMotion) {
      setTypedLines(snippet.code);
      hasTypedRef.current = true;
      return;
    }

    setIsTyping(true);
    setTypedLines([]);
    let lineIdx = 0;
    let charIdx = 0;
    let current = '';

    const typeTimer = setInterval(() => {
      if (lineIdx >= snippet.code.length) {
        clearInterval(typeTimer);
        setIsTyping(false);
        hasTypedRef.current = true;
        return;
      }
      const line = snippet.code[lineIdx];
      if (charIdx <= line.length) {
        current = line.slice(0, charIdx);
        setTypedLines((prev) => {
          const next = [...prev];
          next[lineIdx] = current;
          return next;
        });
        charIdx++;
      } else {
        lineIdx++;
        charIdx = 0;
        current = '';
      }
    }, 15);

    return () => clearInterval(typeTimer);
  }, [sectionProgress, activeSnippet, reducedMotion]);

  return (
    <section
      data-stage-id="code"
      className="relative min-h-screen w-full code-ambient bg-code-bg flex flex-col items-center justify-center overflow-hidden py-20"
    >
      {/* Stage label */}
      <div className="absolute top-8 left-8 md:top-12 md:left-12 z-10">
        <div className="font-mono text-[10px] text-code-keyword/50 uppercase tracking-widest">
          Stage 04
        </div>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-300 mt-1">
          Programación
        </h2>
        <p className="font-mono text-xs text-white/40 mt-1 max-w-xs">
          Logic that makes it move
        </p>
      </div>

      <div className="w-full max-w-5xl mx-auto px-4 pt-32">
        {/* Snippet tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {SNIPPETS.map((s, i) => (
            <button
              key={i}
              onClick={() => setActiveSnippet(i)}
              aria-label={`Show ${s.title} code`}
              className={`font-mono text-xs px-4 py-2 rounded border transition-all whitespace-nowrap ${
                i === activeSnippet
                  ? 'bg-code-panel border-brand-300/50 text-brand-300'
                  : 'bg-code-surface border-code-line text-white/40 hover:text-white/70 hover:border-white/20'
              }`}
            >
              {s.title}.js
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {/* Code panel */}
          <div className="bg-code-panel border border-code-line rounded-lg overflow-hidden">
            {/* Editor chrome */}
            <div className="flex items-center gap-2 px-4 py-2 border-b border-code-line bg-code-surface">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
              <span className="ml-2 font-mono text-[10px] text-white/30">
                {snippet.title.toLowerCase()}.js
              </span>
              {isTyping && (
                <span className="ml-auto font-mono text-[9px] text-brand-300/60 animate-pulse">
                  writing...
                </span>
              )}
            </div>
            {/* Code lines */}
            <div className="p-4 font-mono text-xs leading-relaxed min-h-[300px]">
              {typedLines.map((line, i) => {
                const tokens = tokenizeLine(line);
                return (
                  <div key={i} className="flex">
                    <span className="text-code-comment/50 w-8 shrink-0 text-right pr-3 select-none">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="flex-1">
                      {tokens.map((tok, j) => (
                        <span key={j} className={TOKEN_COLORS[tok.type]}>
                          {tok.text}
                        </span>
                      ))}
                      {isTyping && i === typedLines.length - 1 && (
                        <span className="inline-block w-1.5 h-3.5 bg-brand-300 ml-0.5 animate-blink align-middle" />
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive demo panel */}
          <div className="bg-code-surface border border-code-line rounded-lg overflow-hidden">
            <div className="px-4 py-2 border-b border-code-line">
              <span className="font-mono text-[10px] text-white/30 uppercase tracking-widest">
                Live Preview
              </span>
            </div>
            <div className="p-4">
              <p className="font-mono text-[10px] text-white/40 mb-3">
                {snippet.description}
              </p>
              <PhysicsDemo type={snippet.demoType} reducedMotion={reducedMotion} />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-[10px] text-white/30 uppercase tracking-widest animate-pulse-soft">
        scroll to continue ↓
      </div>
    </section>
  );
}

function PhysicsDemo({ type, reducedMotion }: { type: CodeSnippet['demoType']; reducedMotion: boolean }) {
  if (type === 'jump') return <JumpDemo reducedMotion={reducedMotion} />;
  if (type === 'particles') return <ParticleDemo reducedMotion={reducedMotion} />;
  return <CollisionDemo reducedMotion={reducedMotion} />;
}

function JumpDemo({ reducedMotion }: { reducedMotion: boolean }) {
  const [jumping, setJumping] = useState(false);
  const rafRef = useRef(0);
  const startTimeRef = useRef(0);
  const elRef = useRef<HTMLDivElement>(null);

  const triggerJump = () => {
    if (jumping || reducedMotion) return;
    setJumping(true);
    startTimeRef.current = performance.now();
  };

  useEffect(() => {
    if (!jumping || reducedMotion) return;
    const duration = 800; // ms — matches the jump arc
    const peakOffset = 80; // px — how high the character rises

    const animate = (now: number) => {
      const elapsed = now - startTimeRef.current;
      const t = elapsed / duration;
      if (t >= 1) {
        setJumping(false);
        if (elRef.current) elRef.current.style.transform = 'translateY(0px)';
        return;
      }
      // Parabolic arc: -4t(1-t) gives a smooth up-down curve peaking at t=0.5
      const arc = -4 * t * (1 - t);
      const yOffset = arc * peakOffset;
      if (elRef.current) elRef.current.style.transform = `translateY(${yOffset}px)`;
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [jumping, reducedMotion]);

  return (
    <div
      className="relative w-full h-64 bg-code-bg border border-code-line rounded overflow-hidden flex flex-col"
    >
      {/* Ground line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-brand-300/20" />
      <div className="absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-brand-300/5 to-transparent pointer-events-none" />

      {/* Animated character image */}
      <div
        ref={elRef}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[92%]"
        style={{ willChange: 'transform' }}
      >
        <img
          src="https://i.imgur.com/BDlEv0K.png"
          alt="Character performing a jump"
          className="h-full w-auto object-contain"
          draggable={false}
        />
      </div>

      {/* Click/tap overlay */}
      <button
        onClick={triggerJump}
        aria-label="Trigger jump animation"
        className="absolute inset-0 w-full h-full flex items-end justify-center pb-2 group cursor-pointer"
      >
        <span
          className={`font-mono text-[9px] uppercase tracking-widest transition-colors ${
            jumping
              ? 'text-brand-300/40'
              : 'text-white/30 group-hover:text-brand-300/70'
          }`}
        >
          {jumping ? 'airborne...' : '[click to jump]'}
        </span>
      </button>
    </div>
  );
}

function ParticleDemo({ reducedMotion }: { reducedMotion: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<{ x: number; y: number; vx: number; vy: number; life: number; color: string }[]>([]);
  const rafRef = useRef(0);
  const lastSpawnRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();

    const colors = ['#5eff8b', '#ff7a3d', '#82b1ff', '#ff4d8d'];

    const animate = (time: number) => {
      rafRef.current = requestAnimationFrame(animate);
      ctx.fillStyle = 'rgba(10, 14, 20, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Spawn particles
      if (!reducedMotion && time - lastSpawnRef.current > 80) {
        lastSpawnRef.current = time;
        const cx = canvas.width / 2;
        const cy = canvas.height / 2;
        for (let i = 0; i < 3; i++) {
          particlesRef.current.push({
            x: cx,
            y: cy,
            vx: (Math.random() - 0.5) * 200,
            vy: -Math.random() * 200,
            life: 1,
            color: colors[Math.floor(Math.random() * colors.length)],
          });
        }
      }

      // Update + draw
      const dt = 0.016;
      particlesRef.current = particlesRef.current.filter((p) => p.life > 0);
      for (const p of particlesRef.current) {
        p.vy += 400 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt * 0.8;
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, 3, 3);
      }
      ctx.globalAlpha = 1;
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [reducedMotion]);

  return (
    <div className="relative w-full h-48 bg-code-bg border border-code-line rounded overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full" />
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 font-mono text-[9px] text-white/30 uppercase tracking-widest">
        emitter: active
      </div>
    </div>
  );
}

function CollisionDemo({ reducedMotion }: { reducedMotion: boolean }) {
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [direction, setDirection] = useState({ dx: 2, dy: 1.5 });
  const rafRef = useRef(0);
  const stateRef = useRef({ x: 50, y: 50, dx: 2, dy: 1.5 });
  const [hit, setHit] = useState(false);

  useEffect(() => {
    const animate = () => {
      rafRef.current = requestAnimationFrame(animate);
      const s = stateRef.current;
      s.x += s.dx;
      s.y += s.dy;
      if (s.x <= 0 || s.x >= 150) {
        s.dx = -s.dx;
        setHit(true);
        setTimeout(() => setHit(false), 200);
      }
      if (s.y <= 0 || s.y >= 130) {
        s.dy = -s.dy;
        setHit(true);
        setTimeout(() => setHit(false), 200);
      }
      s.x = Math.max(0, Math.min(150, s.x));
      s.y = Math.max(0, Math.min(130, s.y));
      setPos({ x: s.x, y: s.y });
    };
    if (!reducedMotion) {
      rafRef.current = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(rafRef.current);
    }
  }, [reducedMotion]);

  return (
    <div className="relative w-full h-48 bg-code-bg border border-code-line rounded overflow-hidden">
      {/* Obstacle box */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 w-16 h-16 border-2 border-brand-300/40 rounded" />
      {/* Moving entity */}
      <div
        className={`absolute w-6 h-6 rounded transition-colors duration-100 ${
          hit ? 'bg-anim-accent' : 'bg-brand-300'
        }`}
        style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
      />
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 font-mono text-[9px] text-white/30 uppercase tracking-widest">
        AABB collision: {hit ? 'contact!' : 'clear'}
      </div>
    </div>
  );
}
