import type { Lang } from '../types/lang';
import {
  FeaturePageShell,
  FeatureHero,
  CapabilitiesSection,
  StepsSection,
  ChannelsRibbon,
  MoreFeatures,
  FeatureCTA,
} from './featureShared';
import FeatureScene from '../components/FeatureScene';
import { agendaCapabilityVisuals, agendaStepVisuals } from './agendaVisuals';

// Feature page: scheduling & reminders. Prerendered bilingual route
// (/funciones/agenda/, /en/features/scheduling/), see manifest.ts + routes.tsx.

export default function FeatureScheduling({ initialLang = 'es' }: { initialLang?: Lang }) {
  return (
    <FeaturePageShell initialLang={initialLang} pageId="feature-scheduling">
      <FeatureHero
        scene={
          <FeatureScene
            label={{
              es: 'Ejemplo: una paciente pide cita por WhatsApp y Sofía la agenda en el calendario de la clínica',
              en: 'Example: a patient asks for an appointment on WhatsApp and Sofía books it in the clinic calendar',
            }}
            channel={{ es: 'WhatsApp · En línea', en: 'WhatsApp · Online' }}
            messages={[
              {
                from: 'patient',
                time: '9:12 PM',
                text: {
                  es: 'Hola, ¿tienen espacio esta semana para una valoración de carillas?',
                  en: 'Hi, do you have anything this week for a veneers consultation?',
                },
              },
              {
                from: 'sofia',
                time: '9:12 PM',
                text: {
                  es: '¡Claro! Tengo jueves a las 10:00 AM o viernes a las 4:30 PM con la Dra. Ruiz. ¿Cuál le acomoda?',
                  en: 'Of course! I have Thursday at 10:00 AM or Friday at 4:30 PM with Dr. Ruiz. Which works best for you?',
                },
              },
              {
                from: 'patient',
                time: '9:13 PM',
                text: { es: 'El viernes, por favor.', en: 'Friday, please.' },
              },
              {
                from: 'sofia',
                time: '9:13 PM',
                text: {
                  es: 'Listo, quedó agendada. Le envío la ubicación y un recordatorio un día antes.',
                  en: 'Done, you’re booked. I’ll send you the location and a reminder the day before.',
                },
              },
            ]}
            card={{
              icon: 'calendar-days',
              label: { es: 'Agenda · Viernes', en: 'Calendar · Friday' },
              title: { es: '4:30 PM · Valoración de carillas', en: '4:30 PM · Veneers consultation' },
              detail: { es: 'Paciente nueva · Dra. Ruiz', en: 'New patient · Dr. Ruiz' },
              status: { es: 'Confirmada', en: 'Confirmed' },
            }}
          />
        }
        kicker={{ es: 'Agenda y recordatorios', en: 'Scheduling & reminders' }}
        title={{
          es: 'Citas agendadas, confirmadas y recuperadas,',
          en: 'Appointments booked, confirmed, and recovered,',
        }}
        accent={{ es: 'sin trabajo manual', en: 'with no manual work' }}
        sub={{
          es: 'Sofía agenda directo en tu calendario, envía recordatorios que el paciente puede responder y convierte cancelaciones en huecos llenos. Tu recepción se dedica a los pacientes que ya están en la clínica.',
          en: 'Sofía books straight into your calendar, sends reminders patients can actually reply to, and turns cancellations into filled slots. Your front desk focuses on the patients already in the clinic.',
        }}
        facts={[
          { v: '24/7', l: { es: 'Agenda sin horario de oficina', en: 'Books around the clock' } },
          { v: 'ES + EN', l: { es: 'En los dos idiomas', en: 'In both languages' } },
          { v: '2 vías', l: { es: 'Recordatorios que se responden', en: '2-way reminders patients answer' } },
          { v: '0', l: { es: 'Llamadas manuales de confirmación', en: 'Manual confirmation calls' } },
        ]}
      />
      <CapabilitiesSection
        bg="dark"
        kicker={{ es: 'Qué hace Sofía', en: 'What Sofía does' }}
        title={{ es: 'Tu agenda, administrada de punta a punta', en: 'Your calendar, managed end to end' }}
        items={[
          {
            icon: 'calendar-days',
            visual: agendaCapabilityVisuals.books,
            t: { es: 'Agenda directo en tu calendario', en: 'Books straight into your calendar' },
            d: {
              es: 'Revisa disponibilidad real y confirma la cita en el momento, sin idas y vueltas.',
              en: 'Checks real availability and confirms on the spot, no back and forth.',
            },
          },
          {
            icon: 'compass',
            visual: agendaCapabilityVisuals.qualifies,
            t: { es: 'Califica antes de agendar', en: 'Qualifies before booking' },
            d: {
              es: 'Pregunta lo esencial: tratamiento, urgencia e idioma, antes de apartar el espacio.',
              en: 'Asks the essentials: treatment, urgency, and language, before holding the slot.',
            },
          },
          {
            icon: 'bell-ring',
            visual: agendaCapabilityVisuals.reminders,
            t: { es: 'Recordatorios con respuesta', en: 'Reminders patients can answer' },
            d: {
              es: 'No es un mensaje de una sola vía: el paciente confirma, mueve su cita o pregunta ahí mismo.',
              en: 'Not a one-way blast: the patient confirms, moves the visit, or asks a question right there.',
            },
          },
          {
            icon: 'calendar-clock',
            visual: agendaCapabilityVisuals.reschedules,
            t: { es: 'Reagenda y cancelaciones', en: 'Reschedules & cancellations' },
            d: {
              es: 'Mueve citas, confirma cambios y avisa a tu equipo sin que nadie levante el teléfono.',
              en: 'Moves visits, confirms changes, and updates your team without anyone picking up a phone.',
            },
          },
          {
            icon: 'calendar-plus',
            visual: agendaCapabilityVisuals.fillsGaps,
            t: { es: 'Llena los huecos', en: 'Fills the gaps' },
            d: {
              es: 'Cuando alguien cancela, Sofía ofrece el espacio a quien está esperando una cita.',
              en: 'When someone cancels, Sofía offers the slot to patients waiting for an appointment.',
            },
          },
          {
            icon: 'message-circle',
            visual: agendaCapabilityVisuals.sameDay,
            t: { es: 'Confirmaciones el mismo día', en: 'Same-day confirmations' },
            d: {
              es: 'Un toque final antes de la cita para que tu agenda del día sea la agenda real.',
              en: 'A final touch before the visit so the day you planned is the day you get.',
            },
          },
        ]}
      />
      <StepsSection
        kicker={{ es: 'Un ejemplo de secuencia', en: 'An example sequence' }}
        title={{ es: 'Así se cuida una cita', en: 'How a booking gets protected' }}
        sub={{
          es: 'Tú defines los tiempos y el tono. Esta es una secuencia típica.',
          en: 'You set the timing and the tone. This is a typical sequence.',
        }}
        steps={[
          {
            visual: agendaStepVisuals[0],
            t: { es: 'Una semana antes', en: 'One week out' },
            d: {
              es: 'Recordatorio en el idioma del paciente, con opción de confirmar o mover la cita.',
              en: 'A reminder in the patient’s language, with the option to confirm or move the visit.',
            },
          },
          {
            visual: agendaStepVisuals[1],
            t: { es: 'Un día antes', en: 'One day out' },
            d: {
              es: 'Confirmación final. Si el paciente cancela, Sofía ofrece el espacio a alguien más.',
              en: 'Final confirmation. If the patient cancels, Sofía offers the slot to someone else.',
            },
          },
          {
            visual: agendaStepVisuals[2],
            t: { es: 'Después de la cita', en: 'After the visit' },
            d: {
              es: 'Seguimiento y, cuando toca, la siguiente cita queda propuesta antes de que se olvide.',
              en: 'A follow-up and, when due, the next visit gets proposed before it slips.',
            },
          },
        ]}
      />
      <ChannelsRibbon />
      <MoreFeatures currentId="feature-scheduling" />
      <FeatureCTA
        title={{
          es: 'Deja que tu agenda se administre sola',
          en: 'Let your calendar run itself',
        }}
      />
    </FeaturePageShell>
  );
}
