import type { ReactNode } from 'react';
import Icon, { type IconName } from './Icon';
import { useLang } from '../context/LangContext';

/* Small product scenes for the feature-page heroes: Sofía doing the job in
   the same visual language as the hero PhoneMockup (tokens only, one 8px
   radius, float shadow only on the floating card, text 11px or more, AA
   contrast). Chat lines are in-character clinic dialogue, so they use usted. */

type B = { es: string; en: string };

export interface SceneMessage {
  from: 'patient' | 'sofia';
  text: B;
  time: string;
}

function Bubble({ from, time, children }: { from: SceneMessage['from']; time: string; children: ReactNode }) {
  const sofia = from === 'sofia';
  return (
    <div className={`flex ${sofia ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`rounded-lg px-3 py-2 max-w-[85%] ${
          sofia ? 'bg-teal-light text-charcoal' : 'bg-white text-charcoal border border-gray-200'
        }`}
      >
        <p className="text-[12.5px] leading-snug">{children}</p>
        <div className="flex items-center justify-end gap-1 mt-1 text-[11px] text-gray-600">
          <span>{time}</span>
          {sofia ? <span className="text-teal-dark">✓✓</span> : null}
        </div>
      </div>
    </div>
  );
}

function ChatCard({ messages, channel }: { messages: SceneMessage[]; channel: B }) {
  const { t } = useLang();
  return (
    <div className="rounded-lg overflow-hidden border border-gray-200 bg-offwhite text-left">
      <div className="bg-teal-dark px-4 py-3 flex items-center gap-2.5">
        <img
          src="/img/sofia-bust-160.webp"
          width={160}
          height={160}
          alt=""
          className="w-9 h-9 rounded-full bg-white shrink-0"
        />
        <div className="min-w-0">
          <p className="text-white font-semibold text-sm leading-tight truncate">Sofía · VozClinic</p>
          <p className="text-white text-[11px] mt-0.5">{t(channel)}</p>
        </div>
      </div>
      <div className="p-3 pb-9 sm:pb-3 space-y-2.5">
        {messages.map((m, i) => (
          <Bubble key={i} from={m.from} time={m.time}>
            {t(m.text)}
          </Bubble>
        ))}
      </div>
    </div>
  );
}

export interface SceneCard {
  icon: IconName;
  label: B;
  title: B;
  detail: B;
  status: B;
}

function FloatCard({ card }: { card: SceneCard }) {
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

// Chat on the left, the result of the conversation floating at its lower
// right, overlapping only the chat's padding so no message is covered. Below
// sm the card stacks under the chat, over the chat's extra bottom padding, so
// nothing is positioned outside the column (no sideways scroll).
export default function FeatureScene({
  label,
  channel,
  messages,
  card,
}: {
  label: B;
  channel: B;
  messages: SceneMessage[];
  card: SceneCard;
}) {
  const { lang, t } = useLang();
  return (
    <div className="flex items-end justify-center">
    <div role="img" aria-label={t(label)} className="relative w-full max-w-2xl select-none">
      <div className="sm:w-[66%]">
        <ChatCard messages={messages} channel={channel} />
      </div>
      <div className="relative -mt-6 ml-auto w-[82%] sm:absolute sm:mt-0 sm:right-0 sm:bottom-8 sm:w-60">
        <FloatCard card={card} />
      </div>
    </div>
      {/* Sofía beside the scene from lg up, facing the chat (she faces left) */}
      <img
        src="/img/sofia-480.webp"
        srcSet="/img/sofia-480.webp 480w, /img/sofia-960.webp 960w"
        sizes="200px"
        width={480}
        height={851}
        decoding="async"
        alt={lang === 'es' ? 'Sofía, la recepcionista de VozClinic' : "Sofía, VozClinic's receptionist"}
        className="hidden lg:block w-[200px] h-auto ml-6 shrink-0 select-none"
      />
    </div>
  );
}
