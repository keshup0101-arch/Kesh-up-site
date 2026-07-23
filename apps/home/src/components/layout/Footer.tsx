import { Link } from 'react-router-dom';
import { Instagram, Dribbble, Github, Mail } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import KeshCharacter from '../ui/KeshCharacter';
import CircleStamp from '../ui/CircleStamp';

/**
 * Footer — the "signature" page of the sketchbook.
 * Small Kesh in neutral pose, quick links, social icons, and a short
 * handwritten note. Feels like turning to the last page of the notebook.
 */
export default function Footer() {
  const { t } = useLanguage();

  const quickLinks = [
    { to: '/sobre-mi', label: t.nav.about },
    { to: '/servicios', label: t.nav.services },
    { to: '/portfolio', label: t.nav.portfolio },
    { to: '/contacto', label: t.nav.contact },
  ];

  const socials = [
    { Icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
    { Icon: Dribbble, href: 'https://dribbble.com', label: 'Dribbble' },
    { Icon: Github, href: 'https://github.com', label: 'GitHub' },
    { Icon: Mail, href: 'mailto:hola@keshup.studio', label: 'Email' },
  ];

  return (
    <footer className="relative mt-10 border-t border-ink/10 bg-paper/60 px-5 py-12 sm:px-8">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-start gap-10 md:grid-cols-3">
        {/* Signature block */}
        <div className="flex items-start gap-4">
          <KeshCharacter pose="neutral" size={84} />
          <div>
            <p className="font-kalam text-xl font-bold text-terracota">
              {t.nav.wordmark}
              <span className="text-teal">.</span>
            </p>
            <p className="mt-1 max-w-xs font-kalam text-sm leading-snug text-ink/70">
              {t.footer.keshNote}
            </p>
            {/* Artisanal signature stamp — circular inked "hecho a mano" seal */}
            <div className="mt-4">
              <CircleStamp
                line1={t.footer.stampLine1}
                line2={t.footer.stampLine2}
                rotate={-7}
                size={78}
              />
            </div>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="font-kalam text-base font-bold uppercase tracking-wider text-ink/60">
            {t.footer.quickLinks}
          </h3>
          <ul className="mt-3 space-y-2">
            {quickLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="font-work text-sm text-ink/80 transition-colors hover:text-terracota"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="font-kalam text-base font-bold uppercase tracking-wider text-ink/60">
            {t.footer.social}
          </h3>
          <ul className="mt-3 flex gap-3">
            {socials.map(({ Icon, href, label }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 text-ink/70 transition-all duration-200 hover:-translate-y-0.5 hover:border-terracota hover:text-terracota"
                >
                  <Icon size={16} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Signoff line */}
      <div className="mx-auto mt-10 w-full max-w-6xl border-t border-dashed border-ink/15 pt-5">
        <p className="text-center font-kalam text-sm text-ink/55">
          {t.footer.signoff} · {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
