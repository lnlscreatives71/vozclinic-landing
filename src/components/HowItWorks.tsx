import { useLang } from '../context/LangContext';
import { howItWorks } from '../data/content';
import Icon, { type IconName } from './Icon';

// Connect, learn, work.
const stepIcons: IconName[] = ['link', 'graduation-cap', 'zap'];

export default function HowItWorks() {
  const { t } = useLang();

  return (
    <section className="bg-offwhite py-24" id="como-funciona" aria-label="How it works">
      <div className="section-container">
        {/* Title */}
        <div className="text-center mb-16">
          <span className="text-teal text-xs font-bold tracking-widest uppercase">
            {t({ es: 'El proceso', en: 'The process' })}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-charcoal mt-3 leading-tight">
            {t(howItWorks.title)}
          </h2>
        </div>

        {/* Steps */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {/* Connector line (desktop only) */}
          <div
            className="hidden md:block absolute top-10 left-[calc(16.66%+1.5rem)] right-[calc(16.66%+1.5rem)] border-t border-dashed border-teal"
            aria-hidden="true"
          />

          {howItWorks.steps.map((step, idx) => (
            <div key={idx} className="flex flex-col items-center md:items-start text-center md:text-left">
              {/* Step number + icon */}
              <div className="relative flex items-center justify-center w-20 h-20 mb-6">
                {/* Background circle */}
                <div className="absolute inset-0 rounded-full bg-teal-light border-2 border-teal/20" />
                {/* Icon */}
                <div className="relative text-teal">
                  <Icon name={stepIcons[idx]} className="w-7 h-7" />
                </div>
                {/* Step number badge */}
                <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-teal text-white text-xs font-bold flex items-center justify-center shadow">
                  {step.num}
                </span>
              </div>

              {/* Content */}
              <h3 className="font-bold text-xl text-charcoal leading-snug mb-3">
                {t(step.title)}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {t(step.body)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
