import { useEffect, useRef } from 'react';

/**
 * Ink-drop custom cursor — fits the "Pan & Tinta" (Bread & Ink) concept.
 * A small solid ink point tracks the pointer with zero lag (no transition
 * on transform), while a soft ink-bloom ring trails just behind it with a
 * short, deliberate transition — like ink spreading a beat after the nib
 * touches paper. Hovering anything tagged with `data-cursor="mode"` blooms
 * the ring and reveals a handwritten label for that mode.
 */
type CursorMode = 'default' | 'view' | 'pin' | 'write' | 'drag';

const LABELS: Record<CursorMode, string> = {
  default: '',
  view: 'Mirar',
  pin: 'Clavar',
  write: 'Escribir',
  drag: 'Girar',
};

export default function InkCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const bloomRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const modeRef = useRef<CursorMode>('default');
  const visibleRef = useRef(false);

  useEffect(() => {
    const isTouch = window.matchMedia('(hover: none)').matches;
    if (isTouch) return;

    const move = (e: MouseEvent) => {
      const { clientX: x, clientY: y } = e;
      const pos = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      if (dotRef.current) dotRef.current.style.transform = pos;
      if (bloomRef.current) bloomRef.current.style.transform = pos;

      if (!visibleRef.current) {
        visibleRef.current = true;
        dotRef.current?.style.setProperty('opacity', '1');
        bloomRef.current?.style.setProperty('opacity', '1');
      }

      const target = e.target as HTMLElement | null;
      const zone = target?.closest('[data-cursor]') as HTMLElement | null;
      const mode = (zone?.dataset.cursor as CursorMode) || 'default';
      if (mode !== modeRef.current) {
        modeRef.current = mode;
        const active = mode !== 'default';
        bloomRef.current?.classList.toggle('ink-cursor-bloom--active', active);
        if (labelRef.current) labelRef.current.textContent = LABELS[mode] ?? '';
      }
    };

    const hide = () => {
      visibleRef.current = false;
      dotRef.current?.style.setProperty('opacity', '0');
      bloomRef.current?.style.setProperty('opacity', '0');
    };

    window.addEventListener('mousemove', move);
    document.addEventListener('mouseleave', hide);
    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', hide);
    };
  }, []);

  return (
    <div aria-hidden="true">
      <div ref={bloomRef} className="ink-cursor-bloom">
        <span ref={labelRef} className="ink-cursor-label font-hand" />
      </div>
      <div ref={dotRef} className="ink-cursor-dot" />
    </div>
  );
}
