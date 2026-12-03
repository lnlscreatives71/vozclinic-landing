import { useLang } from '../context/LangContext';
import { finalCta } from '../data/content';
import { bookDemoUrl, waUrl } from '../utils/links';

export default function FinalCTA() {
  const { lang, t } = useLang();

  return (
    <section
      className="relative bg-teal py-24 overflow-hidden"
      aria-label="Final call to action"
    >
      <div className="section-container relative z-10 text-center">
        {/* Title */}
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-5">
          {t(finalCta.title)}
        </h2>

        {/* Sub */}
        <p className="text-white/75 text-lg sm:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
          {t(finalCta.sub)}
        </p>

        {/* Dual CTA: demo booking (primary, gold) + WhatsApp to the founder (secondary, outline) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <a
            href={bookDemoUrl(lang)}
            className="w-full sm:w-auto inline-flex items-center justify-center bg-white text-teal-dark font-bold px-8 py-4 rounded-xl text-base hover:bg-teal-light transition-colors shadow-2xl shadow-black/20"
          >
            {t(finalCta.ctaDemo)}
          </a>
          <a
            href={waUrl}
            className="w-full sm:w-auto inline-flex items-center justify-center bg-transparent text-white font-semibold px-8 py-4 rounded-xl text-base border-2 border-white/60 hover:bg-white/10 transition-colors"
          >
            {t(finalCta.ctaWhatsapp)}
          </a>
        </div>

        {/* Trust micro-copy */}
        <p className="text-white/50 text-sm mt-6">
          {t({ es: 'Sin tarjeta. Sin compromiso. Cancela cuando quieras.', en: 'No card. No commitment. Cancel anytime.' })}
        </p>
      </div>
    </section>
  );
}
