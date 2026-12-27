import { useLang } from '../context/LangContext';
import { footerData, sofiaLines } from '../data/content';
import type { Bilingual } from '../types/lang';

export default function Footer() {
  const { t, lang } = useLang();

  const linkGroups = [footerData.product, footerData.legal, footerData.company];

  // The blog has per-locale routes (/blog/ es, /en/blog/ en); other footer
  // links are shared across languages.
  // Some legal links have a per-locale destination (Spanish and English each
  // have their own terms and privacy pages); the rest are plain strings.
  const localizeHref = (href: string | Bilingual) => {
    if (typeof href !== 'string') return t(href);
    return href === '/blog/' && lang === 'en' ? '/en/blog/' : href;
  };

  return (
    <footer className="bg-charcoal text-gray-400 pt-16 pb-28 sm:pb-16" role="contentinfo">
      <div className="section-container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <a href="/" className="inline-flex items-center min-h-[44px]" aria-label="VozClinic">
              <img
                src="/brand/vozclinic-logo-white.svg"
                alt="VozClinic"
                className="h-8 w-auto"
                width="660"
                height="170"
                loading="lazy"
              />
            </a>
            <p className="text-sm mt-3 leading-relaxed text-gray-400">
              Tijuana, Baja California, MX
            </p>
            <div className="mt-2 text-sm">
              <a href="mailto:hola@vozclinic.com" className="flex items-center min-h-[44px] hover:text-white transition-colors">
                hola@vozclinic.com
              </a>
              <a href="https://wa.me/526633154686" target="_blank" rel="noopener noreferrer" className="flex items-center min-h-[44px] hover:text-white transition-colors">
                WhatsApp +52 663 315 4686
              </a>
            </div>
            <div className="mt-3 text-sm">
              <p className="text-gray-400">{t({ es: 'Prueba a Sofía:', en: 'Try Sofía:' })}</p>
              {sofiaLines.lines.map((line) => (
                <a key={line.href} href={line.href} className="flex items-center min-h-[44px] hover:text-white transition-colors">
                  {t(line.label)}: {line.display}
                </a>
              ))}
            </div>
            <p className="text-xs mt-4 text-gray-400">
              {t(footerData.tagline)}
            </p>
          </div>

          {/* Link columns */}
          {linkGroups.map((group, gIdx) => (
            <div key={gIdx}>
              <h3 className="text-white font-semibold text-sm mb-2">
                {t(group.label)}
              </h3>
              <ul>
                {group.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <a
                      href={localizeHref(link.href)}
                      className="inline-flex items-center min-h-[44px] min-w-[44px] text-sm hover:text-white transition-colors"
                    >
                      {t(link.label)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col lg:flex-row items-center justify-between gap-5">
          <p className="text-xs text-gray-400">
            © 2026 VozClinic.{' '}
            {t({ es: 'Todos los derechos reservados.', en: 'All rights reserved.' })}
          </p>
          {/* LiveKit Startup Program badge (snippet supplied by LiveKit) */}
          <a
            href="https://livekit.com/startups?partnerRef=spa_eKKdzsLCurG9"
            target="_blank"
            rel="noopener"
            className="relative block max-w-full"
          >
            <img
              src="https://livekit.com/startups/badge/livekit-startups-badge-dark.png?pid=spa_eKKdzsLCurG9"
              alt="LiveKit Startup Program member"
              className="w-[280px] max-w-full h-auto"
              width="361"
              height="73"
              loading="lazy"
            />
            <span aria-hidden="true" className="sr-only">LiveKit Startup Program member</span>
            <span className="sr-only">
              LiveKit is an open source cloud platform for voice, video, and physical AI
            </span>
          </a>
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-3 w-3" aria-label="Online">
              <span className="absolute inline-flex h-full w-full rounded-full bg-teal opacity-70 animate-ping" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-teal" />
            </span>
            <span className="text-base font-semibold text-teal-light">
              {t({ es: 'Sofía está en línea ahora', en: 'Sofía is online now' })}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
