import { useCallback, useEffect, useState } from 'react';
import { supabase, type Review } from '@/lib/supabase';
import { useLight, lightToCssVars } from '@/light/TimeContext';
import { Pin, Loader2, Plus } from 'lucide-react';

type PaperStyle = 'kraft' | 'cream' | 'rose' | 'mint';

const PAPER_BG: Record<PaperStyle, string> = {
  kraft: '#d9c4a3',
  cream: '#f0e6cf',
  rose: '#e8c6c0',
  mint: '#c6d8c4',
};
const PAPER_INK: Record<PaperStyle, string> = {
  kraft: '#3a2a18',
  cream: '#4a3522',
  rose: '#5a2f2a',
  mint: '#2c4030',
};
const PAPER_FONT: Record<PaperStyle, string> = {
  kraft: 'font-kalam',
  cream: 'font-hand',
  rose: 'font-scratch',
  mint: 'font-kalam',
};

// deterministic-ish rotation per review id, -4..4 deg
function rotFor(id: string) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0;
  return ((h % 800) / 100) - 4;
}

export default function Corkboard() {
  const { state } = useLight();
  const vars = lightToCssVars(state) as React.CSSProperties;
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    const { data, error } = await supabase
      .from('reviews')
      .select('id, author, body, paper, pinned_at, created_at')
      .order('created_at', { ascending: false });
    if (error) {
      setError('No se pudieron cargar las notas. Vuelve un poco más tarde.');
    } else if (data) {
      setReviews(data as Review[]);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const addNote = async (author: string, body: string, paper: PaperStyle) => {
    const pinnedAt = Math.random() > 0.5 ? 'top' : 'topleft';
    const { data, error } = await supabase
      .from('reviews')
      .insert({ author, body, paper, pinned_at: pinnedAt })
      .select('id, author, body, paper, pinned_at, created_at')
      .maybeSingle();
    if (error || !data) {
      setError('No se pudo clavar la nota. Inténtalo otra vez.');
      return false;
    }
    setReviews((prev) => [data as Review, ...prev]);
    return true;
  };

  return (
    <section className="relative px-6 py-24" style={vars} id="resenas">
      <div className="mx-auto max-w-6xl">
        <header className="mb-12 text-center">
          <p className="font-display text-xs uppercase tracking-[0.35em] text-[color:var(--fg)]/50">
            El tablón
          </p>
          <h2 className="mt-3 font-display text-3xl font-light text-[color:var(--fg)] sm:text-4xl">
            Notas dejadas por <span className="italic">otros que se sentaron aquí</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg font-display text-[15px] text-[color:var(--fg)]/65">
            Cada nota es una persona que se quedó un rato. Si quieres, clava la tuya.
          </p>
        </header>

        {/* cork board */}
        <div className="cork-bg relative rounded-xl p-6 sm:p-10" style={{ perspective: '900px' }}>
          {/* board frame */}
          <div className="pointer-events-none absolute inset-0 rounded-xl ring-8 ring-[#5a3a22] ring-offset-0" />

          {loading ? (
            <div className="flex min-h-[200px] items-center justify-center text-amber-50/80">
              <Loader2 className="animate-spin" size={22} />
            </div>
          ) : error && reviews.length === 0 ? (
            <p className="py-10 text-center font-display text-amber-50/85">{error}</p>
          ) : (
            <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6">
              {reviews.map((r) => (
                <NoteCard key={r.id} review={r} />
              ))}
            </div>
          )}

          {/* pin a new note */}
          <div className="mt-8 flex justify-center">
            {showForm ? (
              <NoteForm
                onSubmit={addNote}
                onCancel={() => setShowForm(false)}
                onDone={() => setShowForm(false)}
              />
            ) : (
              <button
                onClick={() => setShowForm(true)}
                data-cursor="pin"
                className="inline-flex items-center gap-2 rounded-full border border-amber-50/30 bg-black/20 px-5 py-2.5 font-display text-sm text-amber-50/90 backdrop-blur-sm transition hover:bg-black/30 hover:border-amber-50/50"
              >
                <Plus size={16} /> Clavar una nota
              </button>
            )}
          </div>

          {error && reviews.length > 0 && (
            <p className="mt-4 text-center font-display text-[13px] text-amber-50/70">{error}</p>
          )}
        </div>
      </div>
    </section>
  );
}

function NoteCard({ review }: { review: Review }) {
  const paper = (review.paper ?? 'kraft') as PaperStyle;
  const rot = rotFor(review.id);
  return (
    <div
      className="review-note inline-block w-full break-inside-avoid rounded-[2px]"
      data-cursor="view"
      style={{
        background: PAPER_BG[paper],
        color: PAPER_INK[paper],
        transform: `rotate(${rot}deg)`,
      }}
    >
      <span className={`pushpin ${review.pinned_at === 'topleft' ? 'topleft' : 'top'}`} />
      <p className={`${PAPER_FONT[paper]} text-[15px] leading-snug`} style={{ color: PAPER_INK[paper] }}>
        {review.body}
      </p>
      <p className="mt-3 font-hand text-lg opacity-70" style={{ color: PAPER_INK[paper] }}>
        — {review.author}
      </p>
    </div>
  );
}

function NoteForm({
  onSubmit,
  onCancel,
  onDone,
}: {
  onSubmit: (author: string, body: string, paper: PaperStyle) => Promise<boolean>;
  onCancel: () => void;
  onDone: () => void;
}) {
  const [author, setAuthor] = useState('');
  const [body, setBody] = useState('');
  const [paper, setPaper] = useState<PaperStyle>('kraft');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !body.trim()) {
      setErr('Escribe tu nombre y la nota.');
      return;
    }
    setBusy(true);
    setErr(null);
    const ok = await onSubmit(author.trim(), body.trim(), paper);
    setBusy(false);
    if (ok) onDone();
    else setErr('No se pudo clavar la nota. Inténtalo otra vez.');
  };

  return (
    <form
      onSubmit={submit}
      className="w-full max-w-md rounded-[3px] p-6"
      style={{ background: PAPER_BG[paper], color: PAPER_INK[paper] }}
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="pushpin top" style={{ position: 'static', display: 'inline-block', verticalAlign: 'middle' }} />
        <span className="font-hand text-xl">Tu nota</span>
      </div>
      <label className="block font-display text-[13px] uppercase tracking-wider opacity-70">
        Nombre o iniciales
        <input
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          maxLength={40}
          className="mt-1 w-full rounded border border-black/15 bg-white/30 px-3 py-2 font-kalam text-base outline-none focus:border-black/40"
          style={{ color: PAPER_INK[paper] }}
          placeholder="ej. Marta G."
        />
      </label>
      <label className="mt-3 block font-display text-[13px] uppercase tracking-wider opacity-70">
        Tu nota
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          maxLength={280}
          rows={3}
          data-cursor="write"
          className="mt-1 w-full resize-none rounded border border-black/15 bg-white/30 px-3 py-2 font-kalam text-[15px] outline-none focus:border-black/40"
          style={{ color: PAPER_INK[paper] }}
          placeholder="Qué te llevó a quedarte…"
        />
      </label>
      <div className="mt-3 flex items-center gap-2">
        <span className="font-display text-[12px] uppercase tracking-wider opacity-70">Papel:</span>
        {(['kraft', 'cream', 'rose', 'mint'] as PaperStyle[]).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPaper(p)}
            aria-label={`papel ${p}`}
            className="h-6 w-6 rounded-full border-2 transition"
            style={{
              background: PAPER_BG[p],
              borderColor: paper === p ? PAPER_INK[p] : 'transparent',
              boxShadow: paper === p ? `0 0 0 1px ${PAPER_INK[p]}` : 'none',
            }}
          />
        ))}
      </div>
      {err && <p className="mt-3 font-display text-[13px] text-red-900/80">{err}</p>}
      <div className="mt-5 flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="font-display text-sm opacity-70 hover:opacity-100"
        >
          Mejor no
        </button>
        <button
          type="submit"
          disabled={busy}
          data-cursor="pin"
          className="inline-flex items-center gap-2 rounded-full bg-black/25 px-5 py-2 font-display text-sm transition hover:bg-black/35 disabled:opacity-50"
        >
          {busy ? <Loader2 size={15} className="animate-spin" /> : <Pin size={15} />}
          Clavar
        </button>
      </div>
    </form>
  );
}
