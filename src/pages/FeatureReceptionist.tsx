import { LangProvider, useLang } from '../context/LangContext';
import Icon, { type IconName } from '../components/Icon';
import type { Lang } from '../types/lang';
import TopBar from '../components/TopBar';
import FloatingWhatsApp from '../components/FloatingWhatsApp';
import Footer from '../components/Footer';
import { bookDemoUrl, calculatorUrl } from '../utils/links';
import { MoreFeatures, CapabilitiesSection, type CapabilityItem } from './featureShared';
import FeatureScene from '../components/FeatureScene';
import { agendaCapabilityVisuals as av } from './agendaVisuals';
import { communicationCapabilityVisuals as cv } from './communicationVisuals';
import { insuranceCapabilityVisuals as iv } from './insuranceVisuals';
import { answersVisual } from './solutionsVisuals';
import { featurePages } from './manifest';

// Flagship feature page: the AI voice & WhatsApp receptionist. Rendered as an
// integrated, prerendered route (see routes.tsx + manifest.ts). Pre-launch, so
// copy stays capability-focused — no results/outcome claims.

function Hero() {
  const { lang, t } = useLang();
  return (
    <section className="relative bg-offwhite overflow-hidden pt-36 sm:pt-44 pb-20">
      <div className="section-container relative">
        {/* Sofía answering a late-night call */}
        <FeatureScene
          label={{
            es: 'Ejemplo: Sofía contesta una llamada a las 11:48 de la noche y agenda una cita de urgencia',
            en: 'Example: Sofía answers a call at 11:48 at night and books an urgent visit',
          }}
          channel={{ es: 'Llamada de voz · Transcripción', en: 'Voice call · Transcript' }}
          messages={[
            {
              from: 'patient',
              time: '11:48 PM',
              text: {
                es: 'Hola, se me rompió un diente y mañana regreso a San Diego. ¿Me pueden ver temprano?',
                en: 'Hi, I broke a tooth and I head back to San Diego tomorrow. Can you see me early?',
              },
            },
            {
              from: 'sofia',
              time: '11:48 PM',
              text: {
                es: 'Lo siento mucho. Tengo mañana a las 8:30 AM con el Dr. Salas. ¿Le aparto el espacio?',
                en: 'I’m so sorry. I have tomorrow at 8:30 AM with Dr. Salas. Shall I hold it for you?',
              },
            },
            {
              from: 'patient',
              time: '11:49 PM',
              text: { es: 'Sí, por favor.', en: 'Yes, please.' },
            },
            {
              from: 'sofia',
              time: '11:49 PM',
              text: {
                es: 'Listo. Le envío la ubicación por WhatsApp.',
                en: 'Done. I’ll send you the location on WhatsApp.',
              },
            },
          ]}
          card={{
            icon: 'phone',
            label: { es: 'Llamada atendida · 11:48 PM', en: 'Call answered · 11:48 PM' },
            title: { es: 'Mañana 8:30 AM · Urgencia dental', en: 'Tomorrow 8:30 AM · Dental urgency' },
            detail: { es: 'Paciente de San Diego · Dr. Salas', en: 'Patient from San Diego · Dr. Salas' },
            status: { es: 'Agendada', en: 'Booked' },
          }}
        />

        <div className="text-center max-w-3xl mx-auto mt-12">
          {/* Intro line: the copy around the orb */}
          <p className="text-base sm:text-lg font-semibold text-teal mb-4">
            {t({
              es: 'Una sola recepcionista, todos tus canales, los dos idiomas.',
              en: 'One receptionist, every channel, both languages.',
            })}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-charcoal leading-tight">
          {t({
            es: 'Sofía contesta cada llamada y mensaje, ',
            en: 'Sofía answers every call and message, ',
          })}
          <span className="text-teal">
            {t({ es: '24/7', en: '24/7' })}
          </span>
        </h1>
        <p className="text-gray-500 text-lg sm:text-xl mt-6 leading-relaxed">
          {t({
            es: 'En español e inglés, en el canal que tu paciente ya usa. Nunca al buzón, nunca fuera de horario. Agenda, reactiva y da seguimiento sin cargarle más trabajo a tu recepción.',
            en: 'In English and Spanish, on the channel your patient already uses. Never voicemail, never after-hours gaps. She books, reactivates, and follows up without adding to your front desk.',
          })}
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href={bookDemoUrl(lang)}
            className="inline-flex items-center bg-teal text-white font-semibold px-6 py-3.5 rounded-lg hover:bg-teal-dark transition-colors"
          >
            {t({ es: 'Agenda una demo →', en: 'Book a demo →' })}
          </a>
          <a
            href={calculatorUrl(lang)}
            className="inline-flex items-center border border-gray-300 text-charcoal font-semibold px-6 py-3.5 rounded-lg hover:bg-charcoal/5 transition-colors"
          >
            {t({ es: 'Calcula tu ROI', en: 'Calculate your ROI' })}
          </a>
        </div>
        {/* Capability facts (truthful, not results claims) */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {[
            { v: '24/7', l: { es: 'Siempre disponible', en: 'Always on' } },
            { v: 'ES + EN', l: { es: 'Bilingüe nativa', en: 'Natively bilingual' } },
            { v: '6', l: { es: 'Canales', en: 'Channels' } },
            { v: '0', l: { es: 'Llamadas al buzón', en: 'Calls to voicemail' } },
          ].map((s, i) => (
            <div key={i}>
              <div className="font-display text-3xl font-bold text-teal">{s.v}</div>
              <div className="text-gray-500 text-sm mt-1">{t(s.l)}</div>
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}

function Capabilities() {
  const items = [
    { icon: 'phone', visual: answersVisual, t: { es: 'Contesta 24/7', en: 'Answers 24/7' }, d: { es: 'Cada llamada y mensaje, sin buzón y sin horario de oficina.', en: 'Every call and message, no voicemail and no office-hours gap.' } },
    { icon: 'calendar-days', visual: av.books, t: { es: 'Agenda citas', en: 'Books appointments' }, d: { es: 'Califica al paciente y agenda directo en tu calendario.', en: 'Qualifies the patient and books straight into your calendar.' } },
    { icon: 'repeat', visual: cv.reactivation, t: { es: 'Reactivación de listas', en: 'List reactivation' }, d: { es: 'Contacta a pacientes dormidos y los vuelve a agendar.', en: 'Reaches dormant patients and gets them booked again.' } },
    { icon: 'bell-ring', visual: cv.recall, t: { es: 'Recall de pacientes', en: 'Patient recall' }, d: { es: 'Avisa a quien ya toca limpieza, retoque o seguimiento.', en: 'Nudges anyone due for a cleaning, touch-up, or follow-up.' } },
    { icon: 'message-circle', visual: cv.followUps, t: { es: 'Seguimientos post-cita', en: 'Post-appointment follow-ups' }, d: { es: 'Da seguimiento después del tratamiento, en su idioma.', en: 'Follows up after treatment, in the patient’s language.' } },
    { icon: 'calendar-clock', visual: av.reschedules, t: { es: 'Reagenda y cancelaciones', en: 'Reschedules & cancellations' }, d: { es: 'Mueve, confirma y llena huecos sin llamadas manuales.', en: 'Moves, confirms, and fills gaps with no manual calls.' } },
    { icon: 'gift', visual: cv.promotions, t: { es: 'Promociones y campañas', en: 'Promotions & campaigns' }, d: { es: 'Lanza una oferta, responde dudas y agenda a quien dice que sí.', en: 'Launches an offer, answers questions, and books the yeses.' } },
    { icon: 'shield-check', visual: iv.collects, t: { es: 'Verificación de seguros e intake', en: 'Insurance verification & intake' }, d: { es: 'Recopila datos y resuelve dudas de cobertura antes de la cita.', en: 'Collects details and clears coverage questions before the visit.' } },
    { icon: 'globe', visual: cv.bilingual, t: { es: 'Bilingüe de verdad', en: 'Genuinely bilingual' }, d: { es: 'Detecta el idioma y cambia a media conversación.', en: 'Detects the language and switches mid-conversation.' } },
  ] satisfies CapabilityItem[];
  return (
    <CapabilitiesSection
      id="capacidades"
      bg="dark"
      kicker={{ es: 'Qué hace Sofía', en: 'What Sofía does' }}
      title={{ es: 'Una recepcionista que nunca duerme', en: 'A receptionist that never sleeps' }}
      items={items}
    />
  );
}

function Channels() {
  const { t } = useLang();
  const channels = [
    { icon: 'message-circle', name: 'WhatsApp', d: { es: 'Voz y texto, el canal que tus pacientes ya usan.', en: 'Voice and text, the channel your patients already use.' } },
    { icon: 'send', name: 'Telegram', d: { es: 'Misma recepcionista, misma consistencia.', en: 'Same receptionist, same consistency.' } },
    { icon: 'briefcase', name: 'Slack', d: { es: 'Para equipos que coordinan por Slack.', en: 'For teams that coordinate over Slack.' } },
    { icon: 'message-circle', name: 'SMS', d: { es: 'Cuando tu clínica prefiere mensaje de texto.', en: 'When your clinic prefers a text message.' } },
    { icon: 'smartphone', name: { es: 'Línea de voz', en: 'Voice line' }, d: { es: 'Número dedicado para llamadas entrantes y salientes.', en: 'A dedicated number for inbound and outbound calls.' } },
    { icon: 'globe', name: { es: 'Tu sitio web', en: 'Your website' }, d: { es: 'Integrada para agendar por voz sin salir de la página.', en: 'Embedded to book by voice without leaving the page.' } },
  ] satisfies ({ icon: IconName } & Record<string, unknown>)[];
  return (
    <section className="bg-white py-24" id="canales">
      <div className="section-container">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-teal text-xs font-bold tracking-widest uppercase">
            {t({ es: 'Dónde contesta', en: 'Where she answers' })}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-charcoal mt-3 leading-tight">
            {t({ es: 'Una sola recepcionista, en todos tus canales', en: 'One receptionist, across every channel' })}
          </h2>
          <p className="text-gray-500 mt-4">
            {t({ es: 'Tú eliges los canales. Sofía se mantiene consistente en todos, en los dos idiomas.', en: 'You pick the channels. Sofía stays consistent across all of them, in both languages.' })}
          </p>
        </div>
        <div className="grid grid-cols-2 max-[359px]:grid-cols-1 sm:grid-cols-3 gap-5">
          {channels.map((c, i) => (
            <div key={i} className="flex items-start gap-4 bg-offwhite border border-gray-100 rounded-lg p-5">
              <span className="shrink-0 text-teal"><Icon name={c.icon} className="w-7 h-7" /></span>
              <div>
                <div className="font-semibold text-charcoal">{typeof c.name === 'string' ? c.name : t(c.name)}</div>
                <p className="text-gray-500 text-sm leading-relaxed mt-0.5">{t(c.d)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  const { lang, t } = useLang();
  return (
    <section className="bg-teal py-20">
      <div className="section-container text-center">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight mb-4">
          {t({ es: 'Prepárate para dejar de perder llamadas en septiembre', en: 'Get ready to stop losing calls in September' })}
        </h2>
        <p className="text-white text-lg max-w-xl mx-auto mb-8">
          {t({ es: 'Una llamada de 25 minutos. Te enseñamos a Sofía trabajando con los casos de tu clínica.', en: 'A 25-minute call. We show you Sofía working through your clinic\'s own cases.' })}
        </p>
        <a
          href={bookDemoUrl(lang)}
          className="inline-flex items-center bg-white text-teal font-bold px-8 py-4 rounded-lg hover:bg-white/90 transition-colors"
        >
          {t({ es: 'Agenda una demo →', en: 'Book a demo →' })}
        </a>
      </div>
    </section>
  );
}

export default function FeatureReceptionist({ initialLang = 'es' }: { initialLang?: Lang }) {
  return (
    <LangProvider initialLang={initialLang}>
      <div className="min-h-screen font-body">
        <TopBar langHrefs={featurePages.find((p) => p.id === 'feature-receptionist')?.path} />
        <main>
          <Hero />
          <Capabilities />
          <Channels />
          <MoreFeatures currentId="feature-receptionist" />
          <CTA />
        </main>
        <FloatingWhatsApp />
        <Footer />
      </div>
    </LangProvider>
  );
}
