import { useEffect, useRef } from 'react';

/**
 * Cursor — a small pencil-tip dot that trails the pointer with an ~80ms lag.
 * Disabled on touch devices, when reduced-motion is requested, on the Contact
 * page (usability first), and over form inputs.
 */
export default function Cursor() {
  const tipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const tip = tipRef.current;
    if (!tip) return;

    const onMove = (e: MouseEvent) => {
      const el = e.target as Element | null;
      const overInput = !!el?.closest('input, textarea, select');
      const onContact = document.body.classList.contains('page-contact');
      if (overInput || onContact) {
        tip.classList.remove('is-on');
        return;
      }
      tip.classList.add('is-on');
      tip.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    };
    const onLeave = () => tip.classList.remove('is-on');

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return <div ref={tipRef} className="cursor-tip" aria-hidden="true" />;
}
