import { useLang } from '../context/LangContext';
import { partners } from '../data/content';

export default function Partners() {
  const { t } = useLang();

  return (
    <section className="bg-white pb-20 sm:pb-24" aria-labelledby="partners-heading">
      <div className="section-container">
        <h2 id="partners-heading" className="text-center font-display font-bold text-xl sm:text-2xl text-charcoal">
          {t(partners.heading)}
        </h2>
        <ul className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-12 sm:gap-24">
          {partners.items.map((partner) => (
            <li key={partner.name} className="flex flex-col items-center gap-4">
              <img
                src={t(partner.logo)}
                alt={partner.name}
                className="h-24 sm:h-28 w-auto"
                width={partner.width}
                height={partner.height}
                loading="lazy"
              />
              <span className="text-sm font-medium text-gray-600">{t(partner.role)}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
