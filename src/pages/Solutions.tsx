import { useLang } from '../context/LangContext';
import Icon, { type IconName } from '../components/Icon';
import type { Lang } from '../types/lang';
import {
  FeaturePageShell,
  FeatureHero,
  ChannelsRibbon,
  MoreFeatures,
  FeatureCTA,
} from './featureShared';
import FeatureScene from '../components/FeatureScene';
import { practiceVisuals } from './solutionsVisuals';

// Solutions by practice type: dental, med spa, cosmetic surgery, fertility. Prerendered
// bilingual route (/soluciones/, /en/solutions/), see manifest.ts + routes.tsx.

type B = { es: string; en: string };

interface Practice {
  icon: IconName;
  name: B;
  pain: B;
  points: B[];
  link?: { href: B; label: B };
}

const practices: Practice[] = [
  {
    icon: 'smile',
    name: { es: 'Clínicas dentales', en: 'Dental clinics' },
    pain: {
      es: 'Limpiezas vencidas que nadie persigue, huecos por cancelación y pacientes de San Diego preguntando precios en inglés a las 10 pm.',
      en: 'Overdue cleanings nobody chases, cancellation gaps, and San Diego patients asking about pricing in English at 10 pm.',
    },
    points: [
      { es: 'Recall automático de limpiezas y revisiones anuales', en: 'Automatic recall for cleanings and yearly checks' },
      { es: 'Agenda 24/7 en español e inglés, directo en tu calendario', en: '24/7 booking in English and Spanish, straight into your calendar' },
      { es: 'Recopila datos de seguros dentales antes de la cita', en: 'Collects dental insurance details before the visit' },
      { es: 'Reactiva a pacientes que no regresaron', en: 'Reactivates patients who never came back' },
      { es: 'Llena huecos de cancelación con quien espera cita', en: 'Fills cancellation gaps with patients waiting for a slot' },
    ],
    link: {
      href: { es: '/servicio-de-contestacion-dental/', en: '/en/dental-answering-service/' },
      label: { es: 'Servicio de contestación dental →', en: 'Dental answering service →' },
    },
  },
  {
    icon: 'sparkles',
    name: { es: 'Medspas', en: 'Med spas' },
    pain: {
      es: 'Tratamientos que viven de la recompra: si nadie da seguimiento al retoque, la paciente se enfría y la promoción del mes se queda sin leer.',
      en: 'Treatments that live on rebooking: when nobody follows up on the touch-up, the client goes cold and the monthly promo goes unread.',
    },
    points: [
      { es: 'Recordatorios de retoque en el momento indicado', en: 'Touch-up reminders timed to the treatment' },
      { es: 'Promociones y campañas que responden dudas y agendan', en: 'Promotions and campaigns that answer questions and book' },
      { es: 'Seguimiento post-tratamiento en el idioma de cada clienta', en: 'Post-treatment follow-up in each client’s language' },
      { es: 'Responde sobre paquetes, membresías y precios 24/7', en: 'Answers about packages, memberships, and pricing 24/7' },
      { es: 'Reagenda sin fricción cuando la clienta lo pide', en: 'Frictionless rescheduling whenever the client asks' },
    ],
  },
  {
    icon: 'stethoscope',
    name: { es: 'Cirugía cosmética', en: 'Cosmetic surgery' },
    pain: {
      es: 'Leads de Estados Unidos que preguntan por procedimientos, presupuesto y preparación, y esperan respuesta inmediata en inglés antes de decidir entre tres clínicas.',
      en: 'US leads asking about procedures, budget, and prep, expecting an instant answer in English while they decide between three clinics.',
    },
    points: [
      { es: 'Responde preguntas pre-consulta en inglés y español', en: 'Answers pre-consult questions in English and Spanish' },
      { es: 'Califica al lead y agenda la valoración', en: 'Qualifies the lead and books the consultation' },
      { es: 'Intake e historial completos antes de la visita', en: 'Complete intake and history before the visit' },
      { es: 'Seguimiento post-operatorio programado', en: 'Scheduled post-op follow-up' },
      { es: 'Escala casos delicados a tu coordinadora con contexto', en: 'Escalates sensitive cases to your coordinator with context' },
    ],
  },
  {
    icon: 'sprout',
    name: { es: 'Clínicas de fertilidad', en: 'Fertility clinics' },
    pain: {
      es: 'Parejas de Estados Unidos que investigan tratamientos en México escriben de noche con preguntas delicadas sobre costos, tiempos y el primer paso, y necesitan una respuesta clara y discreta en su idioma.',
      en: 'US couples researching treatment in Mexico write at night with sensitive questions about cost, timing, and the first step, and they need a clear, discreet answer in their language.',
    },
    points: [
      { es: 'Responde con discreción sobre tratamientos, costos y tiempos, con la información de tu clínica', en: 'Answers discreetly about treatments, costs, and timing, using your clinic’s own information' },
      { es: 'Agenda la consulta inicial en español e inglés, 24/7', en: 'Books the first consultation in English and Spanish, 24/7' },
      { es: 'Recopila historial e intake antes de la valoración', en: 'Collects history and intake before the first visit' },
      { es: 'Recordatorios de citas de seguimiento y monitoreo', en: 'Reminders for follow-up and monitoring appointments' },
      { es: 'Escala preguntas médicas a tu equipo con contexto', en: 'Escalates medical questions to your team with context' },
    ],
  },
];

function PracticeBlocks() {
  const { t } = useLang();
  return (
    <section className="bg-charcoal py-24">
      <div className="section-container">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-teal-light text-xs font-bold tracking-widest uppercase">
            {t({ es: 'Por tipo de práctica', en: 'By practice type' })}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-3 leading-tight">
            {t({ es: 'La misma Sofía, entrenada en lo tuyo', en: 'The same Sofía, trained on your work' })}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {practices.map((p, i) => (
            <div key={i} className="bg-charcoal-light border border-white/10 rounded-lg p-7 flex flex-col">
              {/* What Sofía does for this practice, shown before it is described */}
              <div className="mb-6 md:min-h-[156px] flex flex-col justify-center">{practiceVisuals[i]}</div>
              <div className="flex items-center gap-3">
                <span className="text-teal-light shrink-0">
                  <Icon name={p.icon} className="w-6 h-6" />
                </span>
                <h3 className="font-display text-xl font-bold text-white">{t(p.name)}</h3>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mt-2 mb-5">{t(p.pain)}</p>
              <ul className="space-y-2.5 mt-auto">
                {p.points.map((pt, j) => (
                  <li key={j} className="flex items-start gap-2.5 text-sm text-gray-100">
                    <span className="text-teal-light font-bold shrink-0" aria-hidden="true">✓</span>
                    <span>{t(pt)}</span>
                  </li>
                ))}
              </ul>
              {p.link && (
                <a
                  href={t(p.link.href)}
                  className="text-teal-light text-sm font-semibold mt-5 inline-block underline-offset-2 hover:underline"
                >
                  {t(p.link.label)}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Solutions({ initialLang = 'es' }: { initialLang?: Lang }) {
  return (
    <FeaturePageShell initialLang={initialLang} pageId="solutions">
      <FeatureHero
        scene={
          <FeatureScene
            label={{
              es: 'Ejemplo: una clienta de medspa pregunta por su retoque y Sofía se lo agenda',
              en: 'Example: a med spa client asks about her touch-up and Sofía books it',
            }}
            channel={{ es: 'WhatsApp · En línea', en: 'WhatsApp · Online' }}
            messages={[
              {
                from: 'patient',
                time: '8:15 PM',
                text: {
                  es: 'Hola, ¿cuándo me toca mi siguiente retoque?',
                  en: 'Hi, when is my next touch-up due?',
                },
              },
              {
                from: 'sofia',
                time: '8:15 PM',
                text: {
                  es: 'Según su última visita, ya le toca. Tengo el jueves a las 5:00 PM. ¿Se lo aparto?',
                  en: 'Based on your last visit, it’s due now. I have Thursday at 5:00 PM. Shall I hold it?',
                },
              },
              {
                from: 'patient',
                time: '8:16 PM',
                text: { es: 'Sí, perfecto.', en: 'Yes, perfect.' },
              },
              {
                from: 'sofia',
                time: '8:16 PM',
                text: {
                  es: 'Listo, quedó agendado. Le mando un recordatorio un día antes.',
                  en: 'Done, you’re booked. I’ll send you a reminder the day before.',
                },
              },
            ]}
            card={{
              icon: 'sparkles',
              label: { es: 'Medspa · Retoque', en: 'Med spa · Touch-up' },
              title: { es: 'Jueves 5:00 PM · Retoque', en: 'Thursday 5:00 PM · Touch-up' },
              detail: { es: 'Clienta frecuente', en: 'Returning client' },
              status: { es: 'Agendado', en: 'Booked' },
            }}
          />
        }
        kicker={{ es: 'Soluciones', en: 'Solutions' }}
        title={{
          es: 'Sofía habla el idioma',
          en: 'Sofía speaks the language',
        }}
        accent={{ es: 'de tu práctica', en: 'of your practice' }}
        sub={{
          es: 'La misma recepcionista, entrenada en lo que tu clínica hace todos los días: dental, medspa, cirugía cosmética o fertilidad. Aprende tus tratamientos, precios y políticas en una sesión de 90 minutos.',
          en: 'The same receptionist, trained on what your clinic does every day: dental, med spa, cosmetic surgery, or fertility. She learns your treatments, pricing, and policies in one 90-minute session.',
        }}
        facts={[
          { v: '4', l: { es: 'Tipos de práctica atendidos hoy', en: 'Practice types served today' } },
          { v: '90 min', l: { es: 'Una sesión para aprender tu clínica', en: 'One session to learn your clinic' } },
          { v: 'ES + EN', l: { es: 'En los dos idiomas', en: 'In both languages' } },
          { v: '24/7', l: { es: 'En todos tus canales', en: 'Across all your channels' } },
        ]}
      />
      <PracticeBlocks />
      <ChannelsRibbon />
      <MoreFeatures currentId="solutions" />
      <FeatureCTA
        title={{
          es: 'Sofía se entrena para tu clínica, no al revés',
          en: 'Sofía trains for your clinic, not the other way around',
        }}
        sub={{
          es: '¿Otro tipo de práctica? Escríbenos igual. Si tus pacientes te escriben o te llaman, Sofía puede contestar.',
          en: 'A different kind of practice? Reach out anyway. If your patients message or call you, Sofía can answer.',
        }}
      />
    </FeaturePageShell>
  );
}
