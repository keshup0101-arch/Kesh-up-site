import { useCallback, useEffect, useRef, useState } from 'react';
import type { StageId } from '@/constants';

interface ScrollData {
  /** 0..1 overall pipeline progress */
  pipelineProgress: number;
  /** index of the active stage */
  activeStageIndex: number;
  /** id of the active stage */
  activeStageId: StageId;
  /** per-section progress 0..1, keyed by stage id */
  sectionProgress: Record<string, number>;
}

export interface ScrollState extends ScrollData {
  /** register a section element for scroll tracking */
  registerSection: (id: string, el: HTMLElement | null) => void;
}

/**
 * Tracks scroll position across the pipeline sections.
 * Uses IntersectionObserver for active-section detection and
 * rAF-throttled scroll listener for progress values.
 */
export function useScrollProgress(sectionIds: StageId[]): ScrollState {
  const [state, setState] = useState<ScrollData>({
    pipelineProgress: 0,
    activeStageIndex: 0,
    activeStageId: sectionIds[0],
    sectionProgress: Object.fromEntries(sectionIds.map((id) => [id, 0])),
  });

  const sectionsRef = useRef<Record<string, HTMLElement | null>>({});
  const frameRef = useRef<number>(0);
  const activeIndexRef = useRef(0);

  const registerSection = useCallback((id: string, el: HTMLElement | null) => {
    sectionsRef.current[id] = el;
  }, []);

  useEffect(() => {
    const compute = () => {
      frameRef.current = 0;
      const viewportH = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight - viewportH;
      const scrollY = window.scrollY;
      const pipelineProgress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

      // Determine active section + per-section progress
      let activeIndex = 0;
      const sectionProgress: Record<string, number> = {};

      sectionIds.forEach((id, i) => {
        const el = sectionsRef.current[id];
        if (!el) {
          sectionProgress[id] = 0;
          return;
        }
        const rect = el.getBoundingClientRect();
        const sectionTop = rect.top + scrollY;
        const sectionH = rect.height;
        // progress within section: 0 when section top at viewport bottom, 1 when section bottom at viewport top
        const raw = (scrollY - sectionTop + viewportH) / (sectionH + viewportH);
        sectionProgress[id] = Math.min(1, Math.max(0, raw));

        // active = section whose center is near viewport center
        const sectionCenter = sectionTop + sectionH / 2;
        const viewportCenter = scrollY + viewportH / 2;
        const dist = Math.abs(sectionCenter - viewportCenter);
        const threshold = sectionH / 2;
        if (dist < threshold) {
          activeIndex = i;
        }
      });

      activeIndexRef.current = activeIndex;
      setState({
        pipelineProgress,
        activeStageIndex: activeIndex,
        activeStageId: sectionIds[activeIndex],
        sectionProgress,
      });
    };

    const onScroll = () => {
      if (!frameRef.current) {
        frameRef.current = requestAnimationFrame(compute);
      }
    };

    compute();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    // IntersectionObserver as backup for active section
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
            const id = entry.target.getAttribute('data-stage-id') as StageId | null;
            if (id) {
              const idx = sectionIds.indexOf(id);
              if (idx >= 0) activeIndexRef.current = idx;
            }
          }
        });
      },
      { threshold: [0.5, 0.75] }
    );

    sectionIds.forEach((id) => {
      const el = sectionsRef.current[id];
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      observer.disconnect();
    };
  }, [sectionIds]);

  return { ...state, registerSection };
}
