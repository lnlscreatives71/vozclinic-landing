import { useLang } from '../context/LangContext';
import { pain } from '../data/content';
import Icon, { type IconName } from './Icon';

const icons: IconName[] = ['message-circle-x', 'clock-alert', 'frown'];

export default function PainPoints() {
  const { t } = useLang();

  return (
    <section className="bg-charcoal py-24" id="problemas" aria-label="Pain points">
      <div className="section-container">
        {/* Section title */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight max-w-2xl mx-auto">
            {t(pain.title)}
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pain.cards.map((card, idx) => (
            <div
              key={idx}
              className="group relative bg-charcoal-light rounded-2xl p-7 border border-white/5 hover:border-teal/40 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Teal left border accent */}
              <div
                className="absolute left-0 top-6 bottom-6 w-1 bg-teal rounded-r-full opacity-60 group-hover:opacity-100 transition-opacity"
                aria-hidden="true"
              />

              {/* Icon */}
              <div className="text-teal mb-5">
                <Icon name={icons[idx]} className="w-8 h-8" />
              </div>

              {/* Title */}
              <h3 className="font-semibold text-lg text-white leading-snug mb-3">
                {t(card.title)}
              </h3>

              {/* Body */}
              <p className="text-gray-400 text-sm leading-relaxed">
                {t(card.body)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
