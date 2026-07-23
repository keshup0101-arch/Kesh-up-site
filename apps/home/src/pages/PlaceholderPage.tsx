import { useLanguage } from '../context/LanguageContext';
import NotebookSection from '../components/ui/NotebookSection';
import SectionTitle from '../components/ui/SectionTitle';
import StickyNote from '../components/ui/StickyNote';
import KeshCharacter, { type KeshPose } from '../components/ui/KeshCharacter';

type PageKey = 'services' | 'portfolio' | 'project' | 'contact' | 'notFound';

type Props = {
  pageKey: PageKey;
  keshPose?: KeshPose;
};

/**
 * PlaceholderPage — a sketchbook-style "coming soon" page. All visible text
 * comes from the active language translation so the ES/EN toggle updates it
 * live, and the chosen language persists across route changes.
 */
export default function PlaceholderPage({ pageKey, keshPose = 'señalando' }: Props) {
  const { t } = useLanguage();
  const page = t.pages[pageKey];

  return (
    <NotebookSection>
      <SectionTitle eyebrow={page.eyebrow} title={page.title} align="center" className="mb-10" />
      <div className="flex flex-col items-center gap-8">
        <KeshCharacter pose={keshPose} size={180} className="animate-float" />
        <StickyNote color="teal" rotate={2}>
          {page.note}
        </StickyNote>
        <p className="font-kalam text-base text-ink/60">{t.footer.signoff}</p>
      </div>
    </NotebookSection>
  );
}
