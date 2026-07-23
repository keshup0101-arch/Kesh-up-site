import { useState } from 'react';
import { Facebook, Instagram, Mail, ArrowRight } from 'lucide-react';
import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useReveal } from '../hooks/useReveal';
import NotebookSection from '../components/ui/NotebookSection';
import KeshCharacter from '../components/ui/KeshCharacter';

function Reveal({ children }: { children: React.ReactNode }) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
      {children}
    </div>
  );
}

// Web3Forms — a backend-less form submission service. The site is 100%
// static (Vercel/Netlify), so the contact form posts directly to Web3Forms'
// API from the browser, and Web3Forms relays the message to
// keshup0101@gmail.com. The access key below is PUBLIC BY DESIGN (Web3Forms
// keys are meant to be exposed client-side, unlike a normal API secret) and
// only authorizes submissions to the destination email configured on the
// Web3Forms account. See the README for the one-time setup step.
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;

const SERVICES = [
  'Diseño y desarrollo de páginas web',
  'Landing Pages',
  'Portafolios personales',
  'Sitios para restaurantes',
  'Marcas de ropa',
  'Pequeños negocios',
  'Rediseño de páginas existentes',
  'Interfaces creativas',
  'Desarrollo Frontend',
];

const SOCIALS = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61591896754967',
    Icon: Facebook,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/keshup_designer/',
    Icon: Instagram,
  },
  {
    label: 'Behance',
    href: 'https://www.behance.net/keshup0101',
    Icon: BehanceIcon,
  },
  {
    label: 'Dribbble',
    href: 'https://dribbble.com/keshup',
    Icon: DribbbleIcon,
  },
];

function BehanceIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M9.5 6.5c1.7 0 3 .8 3 2.6 0 1-.5 1.7-1.3 2.1 1.1.3 1.8 1.1 1.8 2.4 0 2-1.6 2.9-3.5 2.9H3V6.5h6.5zM6.2 8.6v2.1h2.6c.9 0 1.4-.4 1.4-1.1 0-.7-.5-1-1.4-1H6.2zm0 3.7v2.4h2.7c1 0 1.5-.4 1.5-1.2 0-.8-.5-1.2-1.5-1.2H6.2zM21 9.7h-4.5v1.1H21V9.7zm-2.3 1.8c1.8 0 3.1 1.3 3.1 3.1 0 .2 0 .4-.1.6h-4.6c.1.9.7 1.4 1.6 1.4.6 0 1.1-.3 1.3-.8h1.7c-.3 1.3-1.5 2.2-3 2.2-2 0-3.3-1.4-3.3-3.3 0-1.9 1.3-3.2 3.3-3.2zm-1.6 2.4h2.9c-.1-.8-.7-1.3-1.5-1.3s-1.3.5-1.4 1.3z" />
    </svg>
  );
}

function DribbbleIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M5 8c3 2 8 3 14 2" />
      <path d="M4 14c4-1 9 0 13 4" />
      <path d="M9 3.5c3 4 5 9 5 17" />
    </svg>
  );
}

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function Contact() {
  const { lang } = useLanguage();
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    project_type: '',
    idea: '',
    budget: '',
    ideal_date: '',
  });

  useEffect(() => {
    document.body.classList.add('page-contact');
    return () => document.body.classList.remove('page-contact');
  }, []);

  const update = (field: keyof typeof form, value: string) =>
    setForm((f) => ({ ...f, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.project_type.trim() || !form.idea.trim()) {
      setStatus('error');
      setErrorMsg(lang === 'en' ? 'Please fill in the required fields.' : 'Por favor completa los campos obligatorios.');
      return;
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    if (!emailOk) {
      setStatus('error');
      setErrorMsg(lang === 'en' ? 'Please enter a valid email.' : 'Por favor ingresa un correo válido.');
      return;
    }
    setStatus('submitting');
    setErrorMsg('');

    if (!WEB3FORMS_ACCESS_KEY) {
      setStatus('error');
      setErrorMsg(
        lang === 'en'
          ? 'The contact form is not configured yet (missing Web3Forms key).'
          : 'El formulario de contacto todavía no está configurado (falta la clave de Web3Forms).',
      );
      return;
    }

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Nuevo mensaje del portafolio — ${form.name.trim()}`,
          from_name: 'Formulario de contacto — Keshup.dev',
          name: form.name.trim(),
          email: form.email.trim(),
          project_type: form.project_type.trim(),
          idea: form.idea.trim(),
          budget: form.budget.trim() || 'No especificado',
          ideal_date: form.ideal_date.trim() || 'No especificada',
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data?.message || 'Web3Forms request failed');
      }
    } catch {
      setStatus('error');
      setErrorMsg(
        lang === 'en'
          ? 'Something went wrong. Please try again or email me directly.'
          : 'Algo salió mal. Inténtalo de nuevo o escríbeme directo.',
      );
      return;
    }
    setStatus('success');
    setForm({ name: '', email: '', project_type: '', idea: '', budget: '', ideal_date: '' });
  };

  const i18n = {
    eyebrow: lang === 'en' ? 'Contact' : 'Contacto',
    title: lang === 'en' ? "Let's build it together" : 'Construyámoslo juntos',
    intro:
      lang === 'en'
        ? 'If you have an idea, a restaurant, a clothing brand, a small business, or simply a project you want to bring to life, I would love to hear about it. Tell me what you imagine and together we will find the best way to build it.'
        : 'Si tienes una idea, un restaurante, una marca de ropa, un pequeño negocio o simplemente un proyecto que quieres hacer realidad, me encantará escucharlo. Cuéntame qué imaginas y juntos encontraremos la mejor forma de construirlo.',
    servicesLabel: lang === 'en' ? 'What I work on' : 'En qué puedo ayudarte',
    formHeading: lang === 'en' ? 'Send me your idea' : 'Cuéntame tu idea',
    fields: {
      name: lang === 'en' ? 'Name' : 'Nombre',
      email: lang === 'en' ? 'Email' : 'Correo electrónico',
      projectType: lang === 'en' ? 'What is your project about?' : '¿De qué trata tu proyecto?',
      idea: lang === 'en' ? 'Tell me your idea' : 'Cuéntame tu idea',
      budget: lang === 'en' ? 'Approximate budget (optional)' : 'Presupuesto aproximado (opcional)',
      idealDate: lang === 'en' ? 'Ideal date (optional)' : 'Fecha ideal (opcional)',
    },
    placeholders: {
      name: lang === 'en' ? 'Your name' : 'Tu nombre',
      email: lang === 'en' ? 'tucorreo@email.com' : 'tucorreo@email.com',
      projectType: lang === 'en' ? 'A few words about the project' : 'Unas palabras sobre el proyecto',
      idea: lang === 'en' ? 'Describe your idea, what you imagine, what you need…' : 'Describe tu idea, lo que imaginas, lo que necesitas…',
      budget: lang === 'en' ? 'e.g. $1,000 – $2,000' : 'ej. $1,000 – $2,000',
      idealDate: lang === 'en' ? 'e.g. March 2026' : 'ej. marzo 2026',
    },
    submit: lang === 'en' ? 'Send message' : 'Enviar mensaje',
    sending: lang === 'en' ? 'Sending…' : 'Enviando…',
    keshCaption:
      lang === 'en'
        ? 'Kesh already opened a new page of the notebook to hear your idea.'
        : 'Kesh ya abrió una página nueva del cuaderno para escuchar tu idea.',
    successNote:
      lang === 'en'
        ? 'Perfect! Your idea is now noted in the notebook. I will get back to you as soon as possible.'
        : '¡Perfecto! Tu idea ya quedó anotada en el cuaderno. Te responderé lo antes posible.',
    errorNote:
      lang === 'en'
        ? 'Something went wrong. Please try again or email me directly.'
        : 'Algo salió mal. Inténtalo de nuevo o escríbeme directo.',
    socialsLabel: lang === 'en' ? 'Find me here' : 'Encuéntrame en',
    emailLabel: 'keshup0101@gmail.com',
  };

  const fieldBase =
    'w-full rounded-md border border-ink/15 bg-paper/70 px-4 py-3 font-work text-[15px] text-ink placeholder-ink/35 transition-colors focus:border-terracota/60 focus:outline-none focus:ring-2 focus:ring-terracota/20';

  return (
    <NotebookSection tone="cream" id="contacto" className="!py-24">
      <Reveal>
        <div className="mb-16 max-w-3xl">
          <span className="font-kalam text-sm font-normal uppercase tracking-[0.2em] text-teal">
            {i18n.eyebrow}
          </span>
          <h1 className="mt-4 font-kalam text-4xl font-bold leading-tight text-ink sm:text-5xl">
            {i18n.title}
          </h1>
          <p className="mt-6 max-w-2xl font-work text-base leading-relaxed text-ink/80">
            {i18n.intro}
          </p>
        </div>
      </Reveal>

      {/* Services chips */}
      <Reveal>
        <div className="mb-20 max-w-3xl">
          <p className="mb-4 font-kalam text-sm font-semibold text-terracota">
            {i18n.servicesLabel}
          </p>
          <ul className="flex flex-wrap gap-2.5">
            {SERVICES.map((s) => (
              <li
                key={s}
                className="rounded-full border border-ink/15 bg-paper/60 px-3.5 py-1.5 font-work text-[13px] font-medium text-ink/80"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* Form + Kesh companion */}
      <Reveal>
        <div className="relative grid gap-12 lg:grid-cols-[1fr_260px] lg:gap-16">
          {/* Form sheet */}
          <div
            className="relative bg-paper/80 px-6 py-8 sm:px-10 sm:py-10"
            style={{
              borderRadius: '8px 10px 9px 11px',
              border: '1px solid rgba(61,43,34,0.14)',
              boxShadow: '4px 6px 14px rgba(61, 43, 34, 0.18)',
            }}
          >
            <h2 className="mb-6 font-kalam text-2xl font-bold text-ink">{i18n.formHeading}</h2>

            {status === 'success' ? (
              <div
                className="relative mx-auto max-w-md animate-[noteIn_0.5s_ease-out] px-7 py-8 text-center"
                style={{
                  background: '#D4A017',
                  color: '#3D2B22',
                  transform: 'rotate(-2deg)',
                  borderRadius: '4px 6px 5px 7px',
                  boxShadow: '5px 8px 16px rgba(61,43,34,0.28)',
                  clipPath: 'polygon(0 0, 100% 0, 100% 100%, 88% 100%, 100% 82%, 0 82%)',
                }}
              >
                <p className="font-kalam text-lg leading-snug font-bold">{i18n.successNote}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <label htmlFor="c-name" className="mb-1.5 block font-work text-sm font-semibold text-ink">
                    {i18n.fields.name}
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    placeholder={i18n.placeholders.name}
                    className={fieldBase}
                    required
                    autoComplete="name"
                  />
                </div>

                <div>
                  <label htmlFor="c-email" className="mb-1.5 block font-work text-sm font-semibold text-ink">
                    {i18n.fields.email}
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    placeholder={i18n.placeholders.email}
                    className={fieldBase}
                    required
                    autoComplete="email"
                  />
                </div>

                <div>
                  <label htmlFor="c-project" className="mb-1.5 block font-work text-sm font-semibold text-ink">
                    {i18n.fields.projectType}
                  </label>
                  <input
                    id="c-project"
                    type="text"
                    value={form.project_type}
                    onChange={(e) => update('project_type', e.target.value)}
                    placeholder={i18n.placeholders.projectType}
                    className={fieldBase}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="c-idea" className="mb-1.5 block font-work text-sm font-semibold text-ink">
                    {i18n.fields.idea}
                  </label>
                  <textarea
                    id="c-idea"
                    value={form.idea}
                    onChange={(e) => update('idea', e.target.value)}
                    placeholder={i18n.placeholders.idea}
                    rows={5}
                    className={`${fieldBase} resize-y`}
                    required
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-budget" className="mb-1.5 block font-work text-sm font-semibold text-ink">
                      {i18n.fields.budget}
                    </label>
                    <input
                      id="c-budget"
                      type="text"
                      value={form.budget}
                      onChange={(e) => update('budget', e.target.value)}
                      placeholder={i18n.placeholders.budget}
                      className={fieldBase}
                    />
                  </div>
                  <div>
                    <label htmlFor="c-date" className="mb-1.5 block font-work text-sm font-semibold text-ink">
                      {i18n.fields.idealDate}
                    </label>
                    <input
                      id="c-date"
                      type="text"
                      value={form.ideal_date}
                      onChange={(e) => update('ideal_date', e.target.value)}
                      placeholder={i18n.placeholders.idealDate}
                      className={fieldBase}
                    />
                  </div>
                </div>

                {status === 'error' && (
                  <p className="rounded-md border border-terracota/30 bg-terracota/10 px-4 py-3 font-work text-sm text-terracota">
                    {errorMsg || i18n.errorNote}
                  </p>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="group inline-flex items-center gap-2 rounded-md border-2 border-teal bg-teal px-6 py-3 font-work text-sm font-semibold text-paper transition-all duration-200 hover:bg-teal/90 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                  >
                    <span>{status === 'submitting' ? i18n.sending : i18n.submit}</span>
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Kesh companion — secondary, never protagonist */}
          <div className="flex flex-col items-center justify-start lg:items-start">
            <KeshCharacter
              pose="escribiendo-1"
              size={200}
              fixed
              className="opacity-95"
            />
            <p className="mt-5 max-w-[15rem] text-center font-kalam text-sm italic leading-snug text-ink/70 lg:text-left">
              {i18n.keshCaption}
            </p>
          </div>
        </div>
      </Reveal>

      {/* Socials + email */}
      <Reveal>
        <div
          className="mt-20 flex flex-col items-start gap-6 border-t border-ink/10 pt-10 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p className="mb-3 font-kalam text-sm font-semibold text-terracota">{i18n.socialsLabel}</p>
            <ul className="flex flex-wrap items-center gap-3">
              {SOCIALS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-paper/60 text-ink/70 transition-colors hover:border-terracota/50 hover:text-terracota"
                  >
                    <Icon size={18} />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="mailto:keshup0101@gmail.com"
                  aria-label={i18n.emailLabel}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-paper/60 text-ink/70 transition-colors hover:border-terracota/50 hover:text-terracota"
                >
                  <Mail size={18} />
                </a>
              </li>
            </ul>
          </div>
          <a
            href="mailto:keshup0101@gmail.com"
            className="font-work text-sm font-medium text-ink/75 underline decoration-ink/20 underline-offset-4 transition-colors hover:text-terracota hover:decoration-terracota"
          >
            {i18n.emailLabel}
          </a>
        </div>
      </Reveal>
    </NotebookSection>
  );
}
