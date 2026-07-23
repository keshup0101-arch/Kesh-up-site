import { useCallback, useEffect, useState } from 'react';
import { STAGES, type StageId } from '@/constants';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { ParticleField } from '@/components/ParticleField';
import { ProgressIndicator } from '@/components/ProgressIndicator';
import { HeroIntro } from '@/components/HeroIntro';
import { ConceptArt } from '@/components/stages/ConceptArt';
import { Modelado } from '@/components/stages/Modelado';
import { Animacion } from '@/components/stages/Animacion';
import { Programacion } from '@/components/stages/Programacion';
import { Sonido } from '@/components/stages/Sonido';
import { Closing } from '@/components/stages/Closing';

const SECTION_IDS: StageId[] = [...STAGES.map((s) => s.id), 'closing'];

function App() {
  const reducedMotion = useReducedMotion();
  const [introDone, setIntroDone] = useState(false);
  const scrollState = useScrollProgress(SECTION_IDS);
  const { activeStageIndex, sectionProgress, registerSection } = scrollState;
  const activeStage = STAGES[activeStageIndex];

  const handleIntroComplete = useCallback(() => setIntroDone(true), []);

  const handleJump = useCallback((id: StageId) => {
    const el = document.querySelector(`[data-stage-id="${id}"]`);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  }, [reducedMotion]);

  // Register sections with the scroll hook
  useEffect(() => {
    SECTION_IDS.forEach((id) => {
      const el = document.querySelector(`[data-stage-id="${id}"]`) as HTMLElement | null;
      registerSection(id, el);
    });
  }, [registerSection, introDone]);

  return (
    <div className="relative w-full bg-code-bg text-white">
      {/* Boot intro overlay */}
      {!introDone && <HeroIntro onComplete={handleIntroComplete} reducedMotion={reducedMotion} />}

      {/* Global particle system */}
      <ParticleField activeStage={activeStage} reducedMotion={reducedMotion} />

      {/* Fixed pipeline progress indicator */}
      {introDone && (
        <ProgressIndicator
          activeStageIndex={activeStageIndex}
          sectionProgress={sectionProgress}
          onJump={handleJump}
        />
      )}

      {/* Pipeline sections */}
      <main>
        <ConceptArt
          sectionProgress={sectionProgress['concept'] ?? 0}
          reducedMotion={reducedMotion}
        />
        <Modelado
          sectionProgress={sectionProgress['model'] ?? 0}
          reducedMotion={reducedMotion}
        />
        <Animacion
          sectionProgress={sectionProgress['anim'] ?? 0}
          reducedMotion={reducedMotion}
        />
        <Programacion
          sectionProgress={sectionProgress['code'] ?? 0}
          reducedMotion={reducedMotion}
        />
        <Sonido
          sectionProgress={sectionProgress['sound'] ?? 0}
          reducedMotion={reducedMotion}
        />
        <Closing
          sectionProgress={sectionProgress['closing'] ?? 0}
          reducedMotion={reducedMotion}
        />
      </main>
    </div>
  );
}

export default App;
