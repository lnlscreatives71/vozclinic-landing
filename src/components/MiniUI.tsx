import type { ReactNode } from 'react';
import Icon, { type IconName } from './Icon';
import { useLang } from '../context/LangContext';

/* Tiny product fragments for feature cards and steps: a calendar slot, a
   reminder with reply buttons, a checklist. Same language as the hero phone
   mockup and FeatureScene: tokens only, one 8px radius, no shadows, text 11px
   or more with AA contrast. Each one sits on a light "screen" so it reads on
   both the charcoal and the light sections. Decorative: the card's own title
   and text carry the meaning, so screens are aria-hidden. */

type B = { es: string; en: string };

export function MiniScreen({ children }: { children: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="rounded-lg bg-offwhite border border-gray-200 p-3 text-left text-charcoal space-y-2 select-none"
    >
      {children}
    </div>
  );
}

export function MiniHeader({ icon, label }: { icon: IconName; label: B }) {
  const { t } = useLang();
  return (
    <div className="flex items-center gap-1.5 text-teal-dark">
      <Icon name={icon} className="w-3.5 h-3.5 shrink-0" />
      <span className="text-[11px] font-semibold">{t(label)}</span>
    </div>
  );
}

// One line in a list: time or label on the left, text, optional status pill.
export function MiniRow({
  lead,
  text,
  status,
  tone = 'plain',
}: {
  lead?: string | B;
  text: B;
  status?: B;
  tone?: 'plain' | 'active' | 'muted';
}) {
  const { t } = useLang();
  const box =
    tone === 'active'
      ? 'bg-teal-light border-teal/30'
      : 'bg-white border-gray-200';
  return (
    <div className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 ${box}`}>
      {lead && (
        <span className={`text-[11px] font-semibold tabular-nums shrink-0 ${tone === 'muted' ? 'text-gray-600 line-through' : 'text-charcoal'}`}>
          {typeof lead === 'string' ? lead : t(lead)}
        </span>
      )}
      <span className={`text-[11px] leading-snug flex-1 min-w-0 ${tone === 'muted' ? 'text-gray-600 line-through' : 'text-charcoal'}`}>
        {t(text)}
      </span>
      {status && (
        <span className="text-[11px] font-semibold text-teal-dark shrink-0">{t(status)}</span>
      )}
    </div>
  );
}

export function MiniBubble({ from, text }: { from: 'patient' | 'sofia'; text: B }) {
  const { t } = useLang();
  const sofia = from === 'sofia';
  return (
    <div className={`flex ${sofia ? 'justify-end' : 'justify-start'}`}>
      <p
        className={`rounded-lg px-2.5 py-1.5 max-w-[88%] text-[11px] leading-snug ${
          sofia ? 'bg-teal-light text-charcoal' : 'bg-white text-charcoal border border-gray-200'
        }`}
      >
        {t(text)}
      </p>
    </div>
  );
}

// Quick-reply buttons under a message, the first one filled.
export function MiniReplies({ options }: { options: B[] }) {
  const { t } = useLang();
  return (
    <div className="flex justify-end gap-1.5">
      {options.map((o, i) => (
        <span
          key={i}
          className={`text-[11px] font-semibold rounded-full px-2.5 py-0.5 ${
            i === 0 ? 'bg-teal-dark text-white' : 'bg-white text-teal-dark border border-teal/40'
          }`}
        >
          {t(o)}
        </span>
      ))}
    </div>
  );
}

export function MiniCheck({ label, value }: { label: B; value: B }) {
  const { t } = useLang();
  return (
    <div className="flex items-center gap-2 text-[11px]">
      <span className="w-[18px] h-[18px] rounded-full bg-teal-dark text-white grid place-items-center shrink-0 text-[11px] leading-none">
        ✓
      </span>
      <span className="text-gray-600">{t(label)}</span>
      <span className="font-semibold text-charcoal ml-auto">{t(value)}</span>
    </div>
  );
}

export function MiniArrow() {
  return (
    <div className="flex justify-center text-teal-dark text-[11px] leading-none" aria-hidden="true">
      ↓
    </div>
  );
}
