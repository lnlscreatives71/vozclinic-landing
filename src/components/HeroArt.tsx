import Icon, { type IconName } from './Icon';
import { useLang } from '../context/LangContext';

/* Hero art for the feature pages: an illustration of Sofía doing the job
   (generated with Impeccable from the brand's own Sofía artwork; files in
   public/img/hero/) with the result of that job floating over one lower
   corner. Tokens only, one 8px radius, the float shadow only on the card,
   text 11px or more with AA contrast. */

type B = { es: string; en: string };

export interface HeroCard {
  icon: IconName;
  label: B;
  title: B;
  detail: B;
  status: B;
}

function FloatCard({ card }: { card: HeroCard }) {
  const { t } = useLang();
  return (
    <div className="rounded-lg bg-white border border-gray-200 shadow-float p-4 text-left">
      <div className="flex items-center gap-2 text-teal-dark">
        <Icon name={card.icon} className="w-4 h-4 shrink-0" />
        <p className="text-[12px] font-semibold">{t(card.label)}</p>
      </div>
      <p className="text-charcoal font-bold text-[15px] leading-snug mt-2">{t(card.title)}</p>
      <p className="text-gray-600 text-[12px] mt-1">{t(card.detail)}</p>
      <span className="inline-block mt-3 text-[11px] font-semibold text-teal-dark bg-teal-light rounded-full px-2.5 py-0.5">
        {t(card.status)}
      </span>
    </div>
  );
}

// `name` is the file stem in public/img/hero/ (two widths, 768 and 1536).
// Below sm the card sits under the picture, overlapping its bottom edge, so
// nothing is positioned outside the column (no sideways scroll).
export default function HeroArt({
  name,
  alt,
  card,
  cardSide = 'left',
}: {
  name: string;
  alt: B;
  card: HeroCard;
  cardSide?: 'left' | 'right';
}) {
  const { t } = useLang();
  return (
    <div className="relative mx-auto max-w-3xl lg:max-w-none">
      <img
        src={`/img/hero/${name}-1536.webp`}
        srcSet={`/img/hero/${name}-768.webp 768w, /img/hero/${name}-1536.webp 1536w`}
        sizes="(min-width: 1024px) 50vw, (min-width: 768px) 768px, 100vw"
        width={1536}
        height={1024}
        alt={t(alt)}
        fetchPriority="high"
        className="w-full h-auto rounded-lg border border-gray-200 select-none"
      />
      <div
        className={`relative -mt-10 mx-4 sm:absolute sm:mt-0 sm:mx-0 sm:bottom-6 sm:w-64 ${
          cardSide === 'left' ? 'sm:left-6' : 'sm:right-6'
        }`}
      >
        <FloatCard card={card} />
      </div>
    </div>
  );
}
