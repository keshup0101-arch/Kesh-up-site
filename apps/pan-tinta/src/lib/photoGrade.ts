import { useLight, type PhaseName } from '@/light/TimeContext';

/**
 * Per-phase colour grading for real photographs, applied via CSS filters
 * (sepia / hue-rotate / brightness) so the same photo "re-grades" as the
 * day cycle progresses. Shared by the cinematic gallery and the menu card
 * polaroids so every photo lives in the same visual world.
 */
export const PHASE_GRADE: Record<PhaseName, { filter: string; bright: number }> = {
  mañana: { filter: 'saturate(0.9) hue-rotate(-6deg) contrast(1.05)', bright: 1.06 },
  mediodia: { filter: 'saturate(1.02) contrast(1.02)', bright: 1.0 },
  tarde: { filter: 'sepia(0.28) saturate(1.15) hue-rotate(-8deg) brightness(1.04)', bright: 1.02 },
  atardecer: { filter: 'sepia(0.45) saturate(1.3) hue-rotate(-14deg) brightness(0.96)', bright: 0.95 },
  noche: { filter: 'sepia(0.55) saturate(1.1) hue-rotate(-22deg) brightness(0.72)', bright: 0.72 },
};

/** Returns the CSS `filter` string + brightness multiplier for the current phase. */
export function usePhotoGrade() {
  const { phase } = useLight();
  return PHASE_GRADE[phase] ?? PHASE_GRADE.tarde;
}
