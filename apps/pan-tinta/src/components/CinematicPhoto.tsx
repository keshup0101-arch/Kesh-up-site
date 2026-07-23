import { usePhotoGrade } from '@/lib/photoGrade';

/**
 * Cinematic photo with simulated depth of field (vignette + edge darkening),
 * subtle film grain, and colour grading that follows the day cycle via CSS
 * filters (sepia / hue-rotate / brightness), so the same photo "re-grades"
 * as the light changes.
 */
export default function CinematicPhoto({
  src,
  alt,
  className = '',
  ratio = '4 / 3',
}: {
  src: string;
  alt: string;
  className?: string;
  ratio?: string;
}) {
  const grade = usePhotoGrade();

  return (
    <figure
      className={`cine-photo ${className}`}
      style={
        {
          aspectRatio: ratio,
          '--photo-grade': grade.filter,
          '--photo-bright': grade.bright,
        } as React.CSSProperties
      }
    >
      <img src={src} alt={alt} loading="lazy" decoding="async" />
      <div className="cine-grain" />
    </figure>
  );
}
