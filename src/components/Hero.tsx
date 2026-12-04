import { useLang } from '../context/LangContext';
import { hero } from '../data/content';
import { bookDemoUrl, demoUrl } from '../utils/links';
import PhoneMockup from './PhoneMockup';

export default function Hero() {
  const { lang, t } = useLang();

  return (
    <section
      className="relative lg:min-h-screen flex items-center bg-offwhite overflow-hidden pt-24 sm:pt-36"
      aria-label="Hero"
    >

      <div className="section-container w-full py-6 sm:py-16 lg:py-24">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-10 max-w-6xl mx-auto">
          {/* Left — copy */}
          <div className="flex-1 max-w-2xl text-center lg:text-left">

            {/* H1 — Fraunces (serif moment) */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[2.75rem] xl:text-[3.25rem] font-bold leading-[1.05] tracking-tight text-charcoal mb-6 text-balance">
              {t(hero.h1)}
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-2xl text-gray-700 leading-relaxed mb-6 sm:mb-8 font-body text-pretty">
              {t(hero.sub)}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center lg:items-start gap-3 mb-10">
              <a
                href={bookDemoUrl(lang)}
                className="w-full sm:w-auto inline-flex items-center justify-center whitespace-nowrap bg-teal text-white font-semibold px-7 py-4 rounded-lg text-base hover:bg-teal-dark transition-colors"
              >
                {t(hero.primaryCta)}
              </a>
              <a
                href={demoUrl}
                className="w-full sm:w-auto inline-flex items-center justify-center whitespace-nowrap text-charcoal font-semibold px-4 py-4 rounded-lg text-base hover:text-teal transition-colors"
              >
                {t(hero.secondaryCta)}
              </a>
            </div>

            {/* Trust strip */}
            <p className="text-xs font-semibold tracking-widest uppercase text-gray-600 leading-relaxed">
              {t(hero.trust)}
            </p>
          </div>

          {/* Right: the phone mockup, with Sofía on its right facing it (she shows from lg up) */}
          <div className="relative shrink-0 flex items-end justify-center">
            <div className="relative z-10 w-full max-w-[300px] lg:max-w-[340px]">
              <PhoneMockup />
            </div>
            <img
              src="/img/sofia-480.webp"
              srcSet="/img/sofia-480.webp 480w, /img/sofia-960.webp 960w"
              sizes="260px"
              width={480}
              height={851}
              loading="lazy"
              decoding="async"
              alt={lang === 'es' ? 'Sofía, la recepcionista de VozClinic' : "Sofía, VozClinic's receptionist"}
              className="hidden lg:block w-[220px] xl:w-[260px] h-auto -ml-4 xl:-ml-6 select-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
