import type { ReactNode } from 'react';
import Icon, { type IconName } from '../components/Icon';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { LangProvider, useLang } from '../context/LangContext';
import type { Lang } from '../types/lang';
import TopBar from '../components/TopBar';
import FloatingWhatsApp from '../components/FloatingWhatsApp';
import Footer from '../components/Footer';
import { bookDemoUrl, calculatorUrl } from '../utils/links';
import { featurePages } from './manifest';

// Shared building blocks for the feature pages (see manifest.ts). Pre-launch:
// all copy stays capability-focused, no results/outcome claims.

type B = { es: string; en: string };

// `pageId` is the page's id in manifest.ts, so the header's ES/EN toggle
// links to this page's own translation instead of the home page.
export function FeaturePageShell({
  initialLang,
  pageId,
  children,
}: {
  initialLang: Lang;
  pageId: string;
  children: ReactNode;
}) {
  const page = featurePages.find((p) => p.id === pageId);
  return (
    <LangProvider initialLang={initialLang}>
      <div className="min-h-screen font-body">
        <TopBar langHrefs={page?.path} />
        <main>{children}</main>
        <FloatingWhatsApp />
        <Footer />
        <SpeedInsights />
      </div>
      <Analytics />
    </LangProvider>
  );
}

export interface HeroFact {
  v: string;
  l: B;
}

export interface HeroImage {
  src: string;
  width: number;
  height: number;
  alt: B;
}

// Hero shared by the feature pages: same layout language as the flagship
// receptionist page (teal kicker, display h1 with teal accent, CTA pair, facts
// row). Pass `scene` (a HeroArt) to show Sofía doing the job above the
// copy, or `image` for a raster illustration; omit both for a text-only hero.
export function FeatureHero({
  kicker,
  title,
  accent,
  sub,
  facts,
  image,
  scene,
}: {
  kicker: B;
  title: B;
  accent: B;
  sub: B;
  facts: HeroFact[];
  image?: HeroImage;
  scene?: ReactNode;
}) {
  const { lang, t } = useLang();
  return (
    <section className="relative bg-offwhite overflow-hidden pt-36 sm:pt-44 pb-20">
      <div className="section-container relative">
        {image && (
          <img
            src={image.src}
            alt={t(image.alt)}
            width={image.width}
            height={image.height}
            className="mx-auto w-full max-w-2xl lg:max-w-3xl h-auto select-none"
          />
        )}
        {/* With a scene: stacked on phones and tablets, side by side from lg
            (copy left, art right) so the headline and CTA sit above the fold */}
        <div className={scene ? 'lg:grid lg:grid-cols-2 lg:items-center lg:gap-12' : ''}>
        {scene && <div className="lg:order-2">{scene}</div>}
        <div className={`text-center max-w-3xl mx-auto${image ? ' mt-5' : scene ? ' mt-12 lg:mt-0 lg:text-left' : ''}`}>
          <p className="text-base sm:text-lg font-semibold text-teal mb-4">{t(kicker)}</p>
          <h1 className={`font-display text-4xl sm:text-5xl font-bold text-charcoal leading-tight ${scene ? '' : 'lg:text-6xl'}`}>
            {t(title)} <span className="text-teal">{t(accent)}</span>
          </h1>
          <p className="text-gray-500 text-lg sm:text-xl mt-6 leading-relaxed">{t(sub)}</p>
          <div className={`mt-9 flex flex-wrap items-center justify-center gap-3${scene ? ' lg:justify-start' : ''}`}>
            <a
              href={bookDemoUrl(lang)}
              className="inline-flex items-center bg-teal text-white font-semibold px-6 py-3.5 rounded-lg hover:bg-teal-dark transition-colors"
            >
              {t({ es: 'Agenda una demo →', en: 'Book a demo →' })}
            </a>
            <a
              href={calculatorUrl(lang)}
              className="inline-flex items-center border border-gray-300 text-charcoal font-semibold px-6 py-3.5 rounded-lg hover:bg-charcoal/5 transition-colors"
            >
              {t({ es: 'Calcula tu ROI', en: 'Calculate your ROI' })}
            </a>
          </div>
          {/* Capability facts (truthful, not results claims) */}
          <div className={`mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6${scene ? ' lg:grid-cols-2' : ''}`}>
            {facts.map((s, i) => (
              <div key={i}>
                <div className="font-display text-3xl font-bold text-teal">{s.v}</div>
                <div className="text-gray-500 text-sm mt-1">{t(s.l)}</div>
              </div>
            ))}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}

export interface CapabilityItem {
  icon: IconName;
  t: B;
  d: B;
  // A small product fragment (see components/MiniUI) shown in place of the
  // icon tile, so the card shows the feature instead of only describing it.
  visual?: ReactNode;
}

export function CapabilitiesSection({
  kicker,
  title,
  sub,
  items,
  bg = 'offwhite',
  id,
}: {
  kicker: B;
  title: B;
  sub?: B;
  items: CapabilityItem[];
  bg?: 'offwhite' | 'white' | 'dark';
  id?: string;
}) {
  const { t } = useLang();
  // 'dark' puts the section on the charcoal canvas (white headings, cards on
  // the dark surface) to break up the light page.
  const dark = bg === 'dark';
  return (
    <section id={id} className={`${dark ? 'bg-charcoal' : bg === 'white' ? 'bg-white' : 'bg-offwhite'} py-24`}>
      <div className="section-container">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className={`${dark ? 'text-teal-light' : 'text-teal'} text-xs font-bold tracking-widest uppercase`}>
            {t(kicker)}
          </span>
          <h2 className={`font-display text-3xl sm:text-4xl font-bold mt-3 leading-tight ${dark ? 'text-white' : 'text-charcoal'}`}>
            {t(title)}
          </h2>
          {sub && <p className={`mt-4 ${dark ? 'text-gray-300' : 'text-gray-500'}`}>{t(sub)}</p>}
        </div>
        <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 ${items.some((it) => it.visual) ? 'gap-x-8 gap-y-12' : 'gap-5'}`}>
          {items.map((it, i) => (
            <div
              key={i}
              className={
                // A card with a product fragment drops its own box: the
                // fragment is the visual anchor (no card inside a card).
                it.visual
                  ? ''
                  : `rounded-lg p-6 transition-all ${
                      dark
                        ? 'bg-charcoal-light border border-white/10'
                        : 'bg-white border border-gray-100 hover:border-teal/30'
                    }`
              }
            >
              {it.visual ? (
                <div className="mb-5 sm:min-h-[172px] flex flex-col justify-center">{it.visual}</div>
              ) : (
                <div
                  className={`w-11 h-11 grid place-items-center rounded-lg mb-4 ${
                    dark ? 'bg-teal-light text-teal-dark' : 'bg-teal/10 text-teal'
                  }`}
                >
                  <Icon name={it.icon} />
                </div>
              )}
              <h3 className={`font-semibold mb-1.5 ${dark ? 'text-white' : 'text-charcoal'}`}>{t(it.t)}</h3>
              <p className={`text-sm leading-relaxed ${dark ? 'text-gray-300' : 'text-gray-500'}`}>{t(it.d)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export interface Step {
  t: B;
  d: B;
  visual?: ReactNode; // a MiniUI fragment showing this step
}

export function StepsSection({
  kicker,
  title,
  sub,
  steps,
  bg = 'white',
}: {
  kicker: B;
  title: B;
  sub?: B;
  steps: Step[];
  bg?: 'offwhite' | 'white';
}) {
  const { t } = useLang();
  return (
    <section className={`${bg === 'white' ? 'bg-white' : 'bg-offwhite'} py-24`}>
      <div className="section-container">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-teal text-xs font-bold tracking-widest uppercase">{t(kicker)}</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-charcoal mt-3 leading-tight">
            {t(title)}
          </h2>
          {sub && <p className="text-gray-500 mt-4">{t(sub)}</p>}
        </div>
        <ol className="relative grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {/* Timeline rule behind the step numbers (sm and up) */}
          <div aria-hidden="true" className="hidden sm:block absolute left-[16.6%] right-[16.6%] top-5 h-px bg-teal/30" />
          {steps.map((s, i) => (
            <li key={i} className="relative flex flex-col">
              <div
                aria-hidden="true"
                className="relative mx-auto w-10 h-10 rounded-full bg-teal-dark text-white font-display font-bold grid place-items-center mb-4"
              >
                {i + 1}
              </div>
              <div className={s.visual ? 'flex-1' : 'flex-1 bg-offwhite border border-gray-200 rounded-lg p-5'}>
              {s.visual && <div className="mb-4 sm:min-h-[140px] flex flex-col justify-center">{s.visual}</div>}
              <h3 className="font-semibold text-charcoal mb-1.5">{t(s.t)}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{t(s.d)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// Two-column comparison: the status quo on the left, Sofía on the right.
export interface CompareColumn {
  title: B;
  points: B[];
}

export function CompareSection({
  kicker,
  title,
  sub,
  left,
  right,
  bg = 'white',
}: {
  kicker: B;
  title: B;
  sub?: B;
  left: CompareColumn;
  right: CompareColumn;
  bg?: 'offwhite' | 'white';
}) {
  const { t } = useLang();
  return (
    <section className={`${bg === 'white' ? 'bg-white' : 'bg-offwhite'} py-24`}>
      <div className="section-container">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-teal text-xs font-bold tracking-widest uppercase">{t(kicker)}</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-charcoal mt-3 leading-tight">
            {t(title)}
          </h2>
          {sub && <p className="text-gray-500 mt-4">{t(sub)}</p>}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
          <div className="bg-offwhite border border-gray-100 rounded-lg p-7">
            <h3 className="font-display text-xl font-bold text-gray-500 mb-4">{t(left.title)}</h3>
            <ul className="space-y-3">
              {left.points.map((p, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-gray-500 leading-relaxed">
                  <span className="shrink-0 font-bold" aria-hidden="true">✕</span>
                  <span>{t(p)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-teal/5 border border-teal/30 rounded-lg p-7">
            <h3 className="font-display text-xl font-bold text-charcoal mb-4">{t(right.title)}</h3>
            <ul className="space-y-3">
              {right.points.map((p, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-charcoal leading-relaxed">
                  <span className="text-teal shrink-0 font-bold" aria-hidden="true">✓</span>
                  <span>{t(p)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

// FAQ with matching FAQPage JSON-LD rendered alongside it, so the structured
// data can never drift from the visible questions.
export interface FaqItem {
  q: B;
  a: B;
}

export function FaqSection({
  title,
  items,
  bg = 'white',
}: {
  title: B;
  items: FaqItem[];
  bg?: 'offwhite' | 'white';
}) {
  const { lang, t } = useLang();
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q[lang],
      acceptedAnswer: { '@type': 'Answer', text: it.a[lang] },
    })),
  }).replaceAll('<', '\\u003c');
  return (
    <section className={`${bg === 'white' ? 'bg-white' : 'bg-offwhite'} py-24`}>
      <div className="section-container">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-charcoal text-center leading-tight mb-10">
            {t(title)}
          </h2>
          <div className="space-y-3">
            {items.map((it, i) => (
              <details key={i} className="group bg-white border border-gray-100 rounded-lg p-5 open:border-teal/30">
                <summary className="cursor-pointer list-none flex items-start justify-between gap-4 font-semibold text-charcoal">
                  <span>{t(it.q)}</span>
                  <span className="text-teal text-xl leading-none shrink-0 transition-transform group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="text-gray-500 text-sm leading-relaxed mt-3">{t(it.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
    </section>
  );
}

// Compact strip: every channel Sofía covers, linking to the flagship page
// where the full channel grid lives.
const WHATSAPP_PATH =
  'M16.004 3C9.376 3 4 8.376 4 15c0 2.36.69 4.56 1.88 6.42L4 29l7.78-1.84A11.93 11.93 0 0 0 16.004 27C22.633 27 28 21.624 28 15S22.633 3 16.004 3zm0 21.6c-1.86 0-3.6-.55-5.05-1.5l-.36-.23-4.62 1.1 1.13-4.51-.24-.37A9.5 9.5 0 0 1 6.4 15c0-5.3 4.3-9.6 9.6-9.6s9.6 4.3 9.6 9.6-4.3 9.6-9.6 9.6zm5.27-7.18c-.29-.14-1.7-.84-1.96-.94-.26-.1-.45-.14-.64.14-.19.29-.74.94-.9 1.13-.17.19-.33.21-.62.07-.29-.14-1.22-.45-2.33-1.44-.86-.77-1.44-1.72-1.6-2-.17-.29-.02-.45.13-.59.13-.13.29-.34.43-.5.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.14-.64-1.55-.88-2.12-.23-.55-.47-.48-.64-.49-.16-.01-.36-.01-.55-.01-.19 0-.5.07-.76.36-.26.29-1 .98-1 2.38 0 1.4 1.02 2.76 1.17 2.95.14.19 2.01 3.07 4.87 4.3.68.29 1.21.47 1.63.6.68.22 1.31.19 1.8.12.55-.08 1.7-.69 1.94-1.36.24-.67.24-1.24.17-1.36-.07-.12-.26-.19-.55-.34z';

export function ChannelsRibbon() {
  const { lang, t } = useLang();
  // `icon: null` draws the WhatsApp glyph (not in the Lucide set).
  const channels: { label: string; icon: IconName | null }[] = [
    { label: 'WhatsApp', icon: null },
    { label: t({ es: 'Línea de voz', en: 'Voice line' }), icon: 'phone' },
    { label: 'Telegram', icon: 'send' },
    { label: 'Slack', icon: 'hash' },
    { label: 'SMS', icon: 'smartphone' },
    { label: t({ es: 'Tu sitio web', en: 'Your website' }), icon: 'globe' },
  ];
  const receptionist = featurePages.find((p) => p.id === 'feature-receptionist')!;
  return (
    <section className="bg-charcoal py-14">
      <div className="section-container text-center">
        <p className="text-white/60 text-xs font-bold tracking-widest uppercase mb-5">
          {t({ es: 'Disponible en todos tus canales', en: 'Available on every channel' })}
        </p>
        <ul className="grid grid-cols-3 sm:grid-cols-6 gap-3 max-w-3xl mx-auto">
          {channels.map((c) => (
            <li key={c.label} className="flex flex-col items-center gap-2">
              <span className="w-14 h-14 rounded-lg bg-charcoal-light border border-white/10 grid place-items-center text-teal-light">
                {c.icon ? (
                  <Icon name={c.icon} className="w-7 h-7" />
                ) : (
                  <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" className="w-7 h-7">
                    <path d={WHATSAPP_PATH} />
                  </svg>
                )}
              </span>
              <span className="text-white text-sm font-semibold">{c.label}</span>
            </li>
          ))}
        </ul>
        <a
          href={receptionist.path[lang]}
          className="inline-block text-white/80 hover:text-white text-sm font-semibold mt-6 transition-colors underline-offset-2 hover:underline"
        >
          {t({ es: 'Conoce a la recepcionista 24/7 →', en: 'Meet the 24/7 receptionist →' })}
        </a>
      </div>
    </section>
  );
}

// Cross-links to the sibling feature pages, for readers and crawlers alike.
export function MoreFeatures({ currentId }: { currentId: string }) {
  const { lang, t } = useLang();
  // Keyword landing pages (`lp-`) stay out of the feature grid; the footer links them.
  const others = featurePages.filter((p) => p.id !== currentId && !p.id.startsWith('lp-'));
  return (
    <section className="bg-offwhite py-20">
      <div className="section-container">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-charcoal leading-tight">
            {t({ es: 'Explora todo lo que hace Sofía', en: 'Explore everything Sofía does' })}
          </h2>
        </div>
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 gap-4 mx-auto ${
            others.length >= 5 ? 'lg:grid-cols-5 max-w-6xl' : 'lg:grid-cols-4 max-w-5xl'
          }`}
        >
          {others.map((p) => (
            <a
              key={p.id}
              href={p.path[lang]}
              className="bg-white border border-gray-100 rounded-lg p-5 hover:border-teal/30 transition-all"
            >
              <div className="font-semibold text-charcoal">{p.label[lang]}</div>
              <p className="text-gray-500 text-sm leading-relaxed mt-1">{p.blurb[lang]}</p>
              <span className="text-teal text-sm font-semibold mt-3 inline-block">
                {t({ es: 'Ver más →', en: 'Learn more →' })}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeatureCTA({ title, sub }: { title: B; sub?: B }) {
  const { lang, t } = useLang();
  return (
    <section className="bg-teal py-20">
      <div className="section-container text-center">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight mb-4">
          {t(title)}
        </h2>
        <p className="text-white text-lg max-w-xl mx-auto mb-8">
          {t(
            sub ?? {
              es: 'Una llamada de 25 minutos. Te enseñamos a Sofía trabajando con los casos de tu clínica.',
              en: 'A 25-minute call. We show you Sofía working through your clinic\'s own cases.',
            },
          )}
        </p>
        <a
          href={bookDemoUrl(lang)}
          className="inline-flex items-center bg-white text-teal font-bold px-8 py-4 rounded-lg hover:bg-white/90 transition-colors"
        >
          {t({ es: 'Agenda una demo →', en: 'Book a demo →' })}
        </a>
      </div>
    </section>
  );
}
