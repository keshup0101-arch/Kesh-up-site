import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import LanguageToggle from '../ui/LanguageToggle';

/**
 * Navbar — the sketchbook's top binding strip.
 * Kalam wordmark, hand-drawn active indicator, LanguageToggle, and a
 * mobile menu that keeps the notebook feel.
 */
export default function Navbar() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  const links = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/sobre-mi', label: t.nav.about, end: false },
    { to: '/servicios', label: t.nav.services, end: false },
    { to: '/portfolio', label: t.nav.portfolio, end: false },
    { to: '/contacto', label: t.nav.contact, end: false },
  ];

  return (
    <header className="sticky top-0 z-[100] border-b border-ink/10 bg-paper/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 pb-2 pt-4 sm:px-8 sm:pb-3 sm:pt-5">
        {/* Logo — official Keshup mark. Extra top padding + self-padding keeps
            the taller logo from clipping against the navbar's top edge on
            every route (notably /sobre-mi where it was most visible). */}
        <Link
          to="/"
          className="flex shrink-0 items-start transition-transform duration-200 hover:-rotate-1"
          onClick={() => setOpen(false)}
          aria-label={t.nav.wordmark}
        >
          <img
            src="/logo-keshup.png"
            alt={t.nav.wordmark}
            className="w-auto select-none py-1"
            style={{ height: '3.75rem', objectFit: 'contain' }}
            draggable={false}
          />
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `relative rounded-full px-3 py-1.5 font-work text-sm font-semibold transition-colors duration-200 ${
                    isActive ? 'text-terracota' : 'text-ink/75 hover:text-terracota'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <svg
                        className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-terracota"
                        width="28"
                        height="6"
                        viewBox="0 0 28 6"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M2 3 C 8 1, 20 5, 26 2"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <LanguageToggle />
          {/* Mobile menu button */}
          <button
            type="button"
            className="rounded-full p-2 text-ink/70 hover:bg-ink/5 hover:text-terracota md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-ink/10 bg-paper px-5 py-3 md:hidden">
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-lg px-3 py-2 font-work text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-terracota/10 text-terracota'
                        : 'text-ink/80 hover:bg-ink/5'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
