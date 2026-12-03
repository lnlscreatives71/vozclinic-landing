import { useLang } from '../context/LangContext';
import { features } from '../data/content';

import Icon, { type IconName } from './Icon';

// Content names (data/content.ts) to the site's one line-icon set.
const ICONS = {
  chat: 'message-circle',
  calendar: 'calendar-days',
  bell: 'bell-ring',
  globe: 'globe',
  shield: 'shield-check',
  chart: 'chart-column',
  phone: 'phone',
  badge: 'badge-check',
  refresh: 'refresh-cw',
  megaphone: 'megaphone',
} satisfies Record<string, IconName>;

// Bento layout (each row sums to 6 cols on lg):
//   row 1: tile 0 wide (4) + tile 1 narrow (2)
//   row 2: tile 2 narrow (2) + tile 3 wide (4)
//   row 3: tiles 4 & 5 equal (3 each)
//   row 4: tiles 6, 7, 8 equal (2 each)
//   row 5: tile 9 full-width (6)
// colSpans / tealBg are index-aligned with features.tiles — keep their length
// in sync with the number of tiles or the grid falls back to col-span-1.
const colSpans = ['lg:col-span-4', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-4', 'lg:col-span-3', 'lg:col-span-3', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-6'];
const tealBg = [true, false, false, true, false, true, false, false, false, true];

export default function Features() {
  const { t } = useLang();

  return (
    <section className="bg-white py-24" id="funciones" aria-label="Features">
      <div className="section-container">
        {/* Title */}
        <div className="text-center mb-14">
          <span className="text-teal text-xs font-bold tracking-widest uppercase">
            {t({ es: 'Funciones', en: 'Features' })}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-charcoal mt-3 leading-tight">
            {t(features.title)}
          </h2>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
          {features.tiles.map((tile, idx) => (
            <div
              key={idx}
              className={`
                group relative rounded-2xl p-7 border transition-all duration-300 hover:-translate-y-0.5
                ${colSpans[idx]}
                ${tealBg[idx]
                  ? 'bg-teal/5 border-teal/20 hover:border-teal/40 hover:shadow-lg hover:shadow-teal/10'
                  : 'bg-offwhite border-gray-100 hover:border-teal/30 hover:shadow-md'
                }
              `}
            >
              {/* Icon */}
              <div className={`mb-4 ${tealBg[idx] ? 'text-teal' : 'text-teal'}`}>
                <Icon name={ICONS[tile.icon as keyof typeof ICONS]} className="w-7 h-7" />
              </div>

              {/* Content */}
              <div className={tile.wide ? 'max-w-xl' : ''}>
                <h3 className="font-bold text-lg text-charcoal leading-snug mb-2">
                  {t(tile.title)}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {t(tile.body)}
                </p>
              </div>

              {/* Decorative corner mark for wide tiles */}
              {tealBg[idx] && (
                <div
                  className="absolute top-0 right-0 w-20 h-20 opacity-10 rounded-2xl overflow-hidden pointer-events-none"
                  aria-hidden="true"
                >
                  <div className="w-full h-full bg-teal rounded-bl-full" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
