import type { Bilingual } from '../types/lang';

// ──────────────────────────────────────────────────────────────
// Navigation
// ──────────────────────────────────────────────────────────────
export const nav = {
  cta: { es: 'Agenda una demo →', en: 'Book a demo →' } as Bilingual,
};

// ──────────────────────────────────────────────────────────────
// Section 1 — Hero
// ──────────────────────────────────────────────────────────────
export const hero = {
  h1: {
    es: 'El cuidado comienza cuando alguien responde.',
    en: 'Care begins with someone answering.',
  } as Bilingual,
  sub: {
    es: 'La primera experiencia de un paciente con tu clínica no sucede en la sala de espera. Sucede cuando llama o escribe por WhatsApp. Sofía, tu recepcionista virtual con IA, responde en español e inglés, agenda la cita y reactiva a tus pacientes, incluso fuera del horario de atención.',
    en: "A patient's first experience with your clinic doesn't happen in the waiting room. It happens when they call or message on WhatsApp. Sofía, your AI receptionist, answers in Spanish and English, books the appointment, and brings patients back, even after hours.",
  } as Bilingual,
  primaryCta: {
    es: 'Agenda una demo',
    en: 'Book a demo',
  } as Bilingual,
  secondaryCta: {
    es: 'Conoce a Sofía en 2 minutos',
    en: 'Meet Sofía in 2 minutes',
  } as Bilingual,
  trust: {
    es: 'HECHO EN TIJUANA · WHATSAPP BUSINESS API OFICIAL · CUMPLE LFPDPPP',
    en: 'MADE IN TIJUANA · OFFICIAL WHATSAPP BUSINESS API · LFPDPPP COMPLIANT',
  } as Bilingual,
};

// ──────────────────────────────────────────────────────────────
// Section 2 — Pain Points
// ──────────────────────────────────────────────────────────────
export const pain = {
  title: {
    es: 'Tu clínica está perdiendo pacientes, no solo llamadas.',
    en: 'Your clinic is losing patients, not just calls.',
  } as Bilingual,
  cards: [
    {
      title: { es: 'El 70% de tu mercado viene de Estados Unidos', en: '70% of your market comes from the United States' } as Bilingual,
      body: {
        es: 'Más del 70% de los pacientes de turismo médico en México provienen de Estados Unidos, según Baja Health Cluster. Si tu clínica atiende pacientes transfronterizos, ese flujo es tu negocio principal.',
        en: 'Over 70% of medical tourists in Mexico originate from the United States, according to Baja Health Cluster. If your clinic serves cross-border patients, that flow is your primary business.',
      } as Bilingual,
    },
    {
      title: { es: 'Mensajes sin contestar después de hora', en: 'Unanswered messages after hours' } as Bilingual,
      body: {
        es: 'Mensajes de WhatsApp sin contestar a las 11pm. Pacientes de San Diego, Los Ángeles y Phoenix preguntando por precios, preparación pre-quirúrgica y disponibilidad. Cuando nadie responde, contactan a la siguiente clínica de su lista.',
        en: 'Unanswered WhatsApp messages at 11pm. Patients from San Diego, Los Angeles, and Phoenix asking about pricing, pre-op instructions, and availability. When no one responds, they contact the next clinic on their list.',
      } as Bilingual,
    },
    {
      title: { es: 'Llamadas en inglés que no puedes atender', en: 'English calls you can\'t handle' } as Bilingual,
      body: {
        es: 'Llamadas en inglés que tu recepcionista no puede atender. Tu equipo está agotado contestando las mismas preguntas en dos idiomas, 50 veces al día. Y tú estás pagando por leads que se pierden.',
        en: 'English-language calls your receptionist can\'t handle. Your team is burned out answering the same questions in two languages, 50 times a day. And you\'re paying for leads that are slipping away.',
      } as Bilingual,
    },
  ],
};

// ──────────────────────────────────────────────────────────────
// Trust band — credibility strip (below demo, above pricing)
// ──────────────────────────────────────────────────────────────
export const trustBand = {
  items: [
    { es: 'Fundada y operada en Tijuana', en: 'Founded and operated in Tijuana' } as Bilingual,
    { es: 'WhatsApp Business API oficial', en: 'Official WhatsApp Business API' } as Bilingual,
    { es: 'Cumplimiento con LFPDPPP', en: 'LFPDPPP compliant' } as Bilingual,
    { es: 'Logs auditables', en: 'Audit-ready logs' } as Bilingual,
    { es: 'Onboarding en menos de 48 horas', en: 'Onboarding in under 48 hours' } as Bilingual,
  ],
};

// ──────────────────────────────────────────────────────────────
// Partners — logo strip under the testimonial
// ──────────────────────────────────────────────────────────────
export const partners = {
  heading: { es: 'Aliados', en: 'Partners' } as Bilingual,
  items: [
    {
      name: 'Baja Health Cluster',
      role: { es: 'Aliado estratégico', en: 'Strategic partner' } as Bilingual,
      logo: {
        es: '/img/partners/baja-health-cluster.webp',
        en: '/img/partners/baja-health-cluster.webp',
      } as Bilingual,
      width: 507,
      height: 288,
    },
    {
      name: 'Fertilité',
      role: { es: 'Clínica aliada', en: 'Partner clinic' } as Bilingual,
      // The clinic supplies a separate logo lockup for each language.
      logo: {
        es: '/img/partners/fertilite-es.webp',
        en: '/img/partners/fertilite-en.webp',
      } as Bilingual,
      width: 553,
      height: 288,
    },
  ],
};

// ──────────────────────────────────────────────────────────────
// Testimonial — Fertilité · Centro de Medicina Reproductiva (Dr. Walters)
// ──────────────────────────────────────────────────────────────
export const testimonial = {
  kicker: {
    es: 'La experiencia de una clínica',
    en: "One clinic's experience",
  } as Bilingual,
  quote: {
    es: '“Nos ayuda a no perder pacientes potenciales simplemente porque nuestro personal está ocupado o el consultorio está cerrado. El objetivo no es reemplazar a nuestro equipo, sino hacerlo más eficiente.”',
    en: '“[It] helps us avoid losing potential patients simply because our staff is busy or the office is closed. The goal is not to replace our staff, but to make our team more efficient.”',
  } as Bilingual,
  author: {
    name: 'Dr. Fabián Walters Arballo',
    role: {
      es: 'Director Médico, Fertilité · Centro de Medicina Reproductiva, Tijuana',
      en: 'Medical Director, Fertilité · Center for Reproductive Medicine, Tijuana',
    } as Bilingual,
    source: {
      es: 'Traducción de su reseña pública en Google (original en inglés).',
      en: 'From his public Google review.',
    } as Bilingual,
  },
  // VozClinic Google Business Profile: Google's own share link (resolves to the
  // profile panel by its knowledge-graph id, so it survives URL format changes).
  reviewUrl: 'https://share.google/MZtRJJS0VhgrKpd4I',
  fullReview: {
    summary: {
      es: 'Leer la reseña completa (en inglés)',
      en: 'Read the full review',
    } as Bilingual,
    paragraphs: [
      '“At Fertilité, we work with patients from Mexico, the United States, Canada, and other countries, so timely, bilingual communication is an essential part of the patient experience. Our experience with VozClinic has been very positive. What impressed us most is its ability to support our team by responding to patients quickly, in both English and Spanish, including outside regular office hours.”',
      '“In fertility care, patients often have questions before they are ready to schedule a consultation. Being able to provide an immediate response, collect information, assist with scheduling, and guide the patient to the appropriate next step helps us avoid losing potential patients simply because our staff is busy or the office is closed. We also appreciate that the goal is not to replace our staff, but to make our team more efficient.”',
      '“For a medical practice with a significant number of international patients, this is particularly valuable. Patients expect fast, professional communication, and many contact us from different time zones or after business hours. We believe this type of technology will become increasingly important for modern healthcare practices, especially those serving international patients.”',
    ],
    date: {
      es: 'Reseña pública en Google, septiembre de 2026.',
      en: 'Public Google review, September 2026.',
    } as Bilingual,
  },
};

// ──────────────────────────────────────────────────────────────
// Section 3 — How Sofía Works
// ──────────────────────────────────────────────────────────────
export const howItWorks = {
  title: { es: 'Cómo funciona Sofía', en: 'How Sofía works' } as Bilingual,
  steps: [
    {
      num: '01',
      title: { es: 'Conecta tu WhatsApp en 48 horas', en: 'Connect your WhatsApp in 48 hours' } as Bilingual,
      body: {
        es: 'Sofía se vuelve la asistente virtual de WhatsApp Business de tu clínica, en tu mismo número y con el WhatsApp Business API oficial de Meta. Sin cambios para tus pacientes: el mismo número, el mismo nombre, mejor servicio.',
        en: 'Sofía answers on your clinic\'s existing number through Meta\'s official WhatsApp Business API. No change for your patients: same number, same name, better service.',
      } as Bilingual,
    },
    {
      num: '02',
      title: { es: 'Aprende tu clínica en una sesión de 90 minutos', en: 'Learns your clinic in one 90-minute session' } as Bilingual,
      body: {
        es: 'Te entrevistamos sobre precios, servicios, doctores, horarios y preguntas frecuentes. Sofía contesta con la voz de tu clínica: tus palabras, tus precios, tus reglas.',
        en: "We interview you about pricing, services, doctors, hours, and FAQs. Sofía answers in your clinic's voice: your words, your prices, your rules.",
      } as Bilingual,
    },
    {
      num: '03',
      title: { es: 'Trabaja 24/7 y te entrega lo importante', en: 'Works 24/7 and hands you what matters' } as Bilingual,
      body: {
        es: 'Contesta preguntas, agenda citas, envía recordatorios, recolecta datos del paciente. Cuando alguien quiere hablar con un humano o pregunta algo fuera del libreto, escala a tu equipo en segundos.',
        en: 'Answers questions, books appointments, sends reminders, collects patient info. When someone wants a human or asks something off-script, it escalates to your team in seconds.',
      } as Bilingual,
    },
  ],
};

// ──────────────────────────────────────────────────────────────
// Section 4 — Features
// ──────────────────────────────────────────────────────────────
export const features = {
  title: { es: 'Lo que Sofía hace por tu clínica', en: 'What Sofía does for your clinic' } as Bilingual,
  tiles: [
    {
      icon: 'chat',
      title: { es: 'Recepcionista virtual bilingüe, 24/7', en: 'Bilingual virtual receptionist, 24/7' } as Bilingual,
      body: { es: 'Responde en español e inglés sin esperar a la mañana. Respuesta en segundos, a cualquier hora.', en: 'Replies in Spanish and English with no waiting until morning. Response in seconds, any time of day.' } as Bilingual,
      wide: true,
    },
    {
      icon: 'calendar',
      title: { es: 'Agenda citas directamente en tu calendario', en: 'Books appointments in your calendar' } as Bilingual,
      body: { es: 'Integra con Google Calendar, Outlook y Open Dental.', en: 'Integrates with Google Calendar, Outlook and Open Dental.' } as Bilingual,
      wide: false,
    },
    {
      icon: 'bell',
      title: { es: 'Envía recordatorios automáticos', en: 'Sends automatic reminders' } as Bilingual,
      body: { es: '24h y 2h antes de cada cita. Reduce no-shows hasta 40%.', en: '24h and 2h before each appointment. Cuts no-shows by up to 40%.' } as Bilingual,
      wide: false,
    },
    {
      icon: 'globe',
      title: { es: 'Atiende pacientes de Estados Unidos', en: 'Handles patients from the United States' } as Bilingual,
      body: { es: 'Instrucciones para cruzar la frontera, en inglés, incluidas automáticamente.', en: 'Border-crossing instructions in English, included automatically.' } as Bilingual,
      wide: true,
    },
    {
      icon: 'badge',
      title: { es: 'Verifica seguros antes de la cita', en: 'Verifies insurance before the visit' } as Bilingual,
      body: { es: 'Llama a la aseguradora antes de la cita para confirmar beneficios, vigencia y autorización previa, y da seguimiento a tus reclamaciones. Complemento disponible en cualquier plan.', en: 'Calls the insurer before the visit to confirm benefits, eligibility, and pre-authorization, and follows up on your claims. Add-on available on any plan.' } as Bilingual,
      wide: false,
    },
    {
      icon: 'refresh',
      title: { es: 'Reactiva a tus pacientes inactivos', en: 'Reactivates your inactive patients' } as Bilingual,
      body: { es: 'Contacta a tu lista para exámenes anuales y seguimientos, y vuelve a llenar tu agenda con pacientes que ya confían en ti.', en: 'Reaches out to your list for annual exams and follow-ups, refilling your calendar with patients who already trust you.' } as Bilingual,
      wide: false,
    },
    {
      icon: 'shield',
      title: { es: 'Escala solo cuando importa', en: 'Escalates only when it matters' } as Bilingual,
      body: { es: 'Emergencias, quejas y casos complejos van directo a tu equipo.', en: 'Emergencies, complaints, and complex cases go straight to your team.' } as Bilingual,
      wide: false,
    },
    {
      icon: 'chart',
      title: { es: 'Reporte semanal por WhatsApp', en: 'Weekly WhatsApp report' } as Bilingual,
      body: { es: 'Citas agendadas, mensajes gestionados e ingresos potenciales, cada lunes.', en: 'Appointments booked, messages handled, and potential revenue, every Monday.' } as Bilingual,
      wide: false,
    },
    {
      icon: 'megaphone',
      title: { es: 'Lanza promociones y campañas', en: 'Runs promotions and campaigns' } as Bilingual,
      body: { es: 'Envía ofertas y mensajes de seguimiento por WhatsApp a los pacientes correctos, en el momento correcto.', en: 'Sends offers and follow-up messages over WhatsApp to the right patients, at the right time.' } as Bilingual,
      wide: false,
    },
    {
      icon: 'phone',
      title: { es: 'También contesta llamadas telefónicas', en: 'Also takes phone calls' } as Bilingual,
      body: {
        es: 'Voz IA en español e inglés para pacientes que prefieren llamar. Toma datos, agenda citas y escala a tu equipo igual que en WhatsApp.',
        en: 'AI voice in Spanish and English for patients who\'d rather call. Collects info, books appointments, and escalates to your team the same way WhatsApp does.',
      } as Bilingual,
      wide: true,
    },
  ],
};

// ──────────────────────────────────────────────────────────────
// Section 5 — Demo
// ──────────────────────────────────────────────────────────────
export const demo = {
  title: { es: 'Mira a Sofía en acción', en: 'See Sofía in action' } as Bilingual,
  body: {
    es: 'Un recorrido de menos de dos minutos: el cambio de idioma a media conversación, precios al instante, un horario ya ocupado que Sofía corrige sola, y dos citas resueltas en una sola visita. Momentos reales de WhatsApp.',
    en: 'An under-two-minute tour: the mid-conversation language switch, instant pricing, an already-booked time Sofía catches on her own, and two appointments handled in a single visit. Real WhatsApp moments.',
  } as Bilingual,
  cta: { es: 'Ver el recorrido →', en: 'Watch the tour →' } as Bilingual,
};

// ──────────────────────────────────────────────────────────────
// Section 7 — Pricing
// ──────────────────────────────────────────────────────────────
// Peso figures are INDICATIVE ONLY — USD is the billing currency and the price
// of record. Derived from 16.97 MXN/USD (27 August 2026), rounded to the
// nearest 10 pesos. The rate shown in `fxNote` below must be updated in the
// same edit as these figures, or the page will contradict itself.
export const pricing = {
  title: { es: 'Precios mensuales', en: 'Monthly pricing' } as Bilingual,
  subtitle: {
    es: 'Sin contratos a largo plazo. Cambia de plan cuando tu volumen cambie.',
    en: 'No long-term contracts. Change plans when your volume changes.',
  } as Bilingual,
  plans: [
    {
      name: 'Esencial',
      usd: '$299',
      mxn: '$5,070 MXN',
      desc: { es: '1 doctor, 1 ubicación, hasta 600 conversaciones/mes', en: '1 doctor, 1 location, up to 600 conversations/mo' } as Bilingual,
      highlight: false,
    },
    {
      name: 'Profesional',
      usd: '$599',
      mxn: '$10,170 MXN',
      desc: { es: '2–4 doctores, 1 ubicación, hasta 1,500 conversaciones/mes', en: '2–4 doctors, 1 location, up to 1,500 conversations/mo' } as Bilingual,
      highlight: true,
    },
    {
      name: 'Avanzado',
      usd: '$1,499',
      mxn: '$25,440 MXN',
      desc: { es: '5 o más doctores, hasta 4,000 conversaciones/mes', en: '5 or more doctors, up to 4,000 conversations/mo' } as Bilingual,
      highlight: false,
    },
    {
      name: 'White-label',
      usd: '$4,999',
      mxn: '$84,830 MXN',
      desc: { es: 'Tu agencia o grupo de clínicas, marca propia', en: 'Your agency or clinic group, your brand' } as Bilingual,
      highlight: false,
    },
  ],
  // The billing detail (tax, currency, exchange rate, how conversations are
  // counted, overage, add-on terms) lives in section 8 of /terminos/ and /terms/;
  // add-on descriptions and prices are also on /canales/ and /channels/.
  footer: {
    es: 'Implementación: $399 USD, pago único (incluida para miembros del Baja Health Cluster).',
    en: 'Implementation: $399 USD, one time (included for Baja Health Cluster members).',
  } as Bilingual,
  termsLink: {
    es: 'Detalles de cobro, conversaciones y tipo de cambio en los Términos',
    en: 'Billing, conversation and exchange-rate details are in our Terms',
  } as Bilingual,
  // December 2026 promotion. Hidden automatically after `promoEnds`
  // (end of Dec 31, 2026, Tijuana time). Remove or replace once it expires.
  promoEnds: '2027-01-01T00:00:00-08:00',
  promo: {
    title: { es: 'Promoción de diciembre', en: 'December offer' } as Bilingual,
    body: {
      es: 'Firma tu orden de servicio a más tardar el 31 de diciembre de 2026 (hora de Tijuana) y no pagas la implementación ($399 USD). Para clínicas nuevas, una vez por clínica. Los complementos se cobran a su precio normal.',
      en: 'Sign your service order by December 31, 2026 (Tijuana time) and there\'s no setup fee: the $399 USD implementation fee is waived. New clinics, once per clinic. Add-ons are billed at their regular price.',
    } as Bilingual,
    cta: { es: 'Agenda tu demo →', en: 'Book your demo →' } as Bilingual,
    footerNote: { es: ' Sin costo con la promoción de diciembre.', en: ' Waived under the December offer.' } as Bilingual,
  },
};

// ──────────────────────────────────────────────────────────────
// Section 8 — FAQ
// ──────────────────────────────────────────────────────────────
export const faq = {
  title: { es: 'Preguntas frecuentes', en: 'Frequently asked questions' } as Bilingual,
  items: [
    {
      q: { es: '¿Necesito cambiar mi número de WhatsApp?', en: 'Do I need to change my WhatsApp number?' } as Bilingual,
      a: {
        es: 'No. Usamos tu número actual con el WhatsApp Business API oficial. Tus pacientes no notan nada, solo que ahora siempre les contestan rápido.',
        en: 'No. We use your current number on the official WhatsApp Business API. Your patients notice nothing, except that they\'re always answered quickly now.',
      } as Bilingual,
    },
    {
      q: { es: '¿Cuánto cuesta una recepcionista virtual con IA para mi clínica?', en: 'How much does an AI receptionist cost for a clinic?' } as Bilingual,
      a: {
        es: 'VozClinic empieza en $299 USD al mes (impuestos no incluidos): 1 doctor, 1 ubicación y hasta 600 conversaciones. El plan Profesional cuesta $599 USD para 2 a 4 doctores. Sin contratos a largo plazo y con tu mismo número de WhatsApp.',
        en: 'VozClinic starts at $299 USD a month (taxes not included): 1 doctor, 1 location, and up to 600 conversations. Professional is $599 USD for 2 to 4 doctors. No long-term contracts, and you keep your WhatsApp number.',
      } as Bilingual,
    },
    {
      q: { es: '¿Qué pasa si Sofía no sabe la respuesta?', en: 'What if Sofía doesn\'t know the answer?' } as Bilingual,
      a: {
        es: 'Escala automáticamente a tu equipo por WhatsApp interno o por el dashboard. Sofía nunca inventa precios, diagnósticos, ni promesas médicas.',
        en: 'It automatically escalates to your team via internal WhatsApp or the dashboard. Sofía never invents prices, diagnoses, or medical promises.',
      } as Bilingual,
    },
    {
      q: { es: '¿Habla inglés de verdad o es traducción de Google?', en: 'Does it really speak English or is it Google Translate?' } as Bilingual,
      a: {
        es: 'Habla inglés natural. Probada con pacientes reales de San Diego, Los Ángeles, y Phoenix. Si quieres, te mandamos transcripciones reales.',
        en: 'It speaks natural English. Tested with real patients from San Diego, LA, and Phoenix. If you want, we\'ll send you real transcripts.',
      } as Bilingual,
    },
    {
      q: { es: '¿Qué tan rápido se instala?', en: 'How quickly does it install?' } as Bilingual,
      a: {
        es: '48 horas desde que inicias el servicio. La sesión de entrenamiento de 90 minutos sucede en los primeros 5 días. Producción completa: día 7.',
        en: '48 hours from the day you start service. The 90-minute training session happens in the first 5 days. Full production: day 7.',
      } as Bilingual,
    },
    {
      q: { es: '¿Quién hace los cambios al agente después de los primeros 7 días?', en: 'Who handles changes to the agent after the first 7 days?' } as Bilingual,
      a: {
        es: 'Yo. Si necesitas cambiar algo en la configuración de tu agente, me dices y yo lo hago. No tiene costo extra: está incluido en tu mensualidad.',
        en: "I do. If you need a change to your agent's configuration or setup, tell me and I'll take care of it. There's no extra charge: it's included in your monthly fee.",
      } as Bilingual,
    },
    {
      q: { es: '¿Cumple con la ley mexicana de protección de datos?', en: 'Does it comply with Mexican data protection law?' } as Bilingual,
      a: {
        es: 'Sí. Cumplimos con la LFPDPPP, la ley mexicana de protección de datos: consentimiento del paciente capturado en la conversación, Aviso de Privacidad publicado, registros auditables, y nunca compartimos datos con terceros.',
        en: "Yes. We comply with the LFPDPPP, Mexico's data protection law: patient consent captured in the conversation, a published Aviso de Privacidad, auditable logs, and we never share data with third parties.",
      } as Bilingual,
    },
    {
      q: { es: '¿Qué pasa si quiero cancelar?', en: 'What if I want to cancel?' } as Bilingual,
      a: {
        es: 'Cancela cuando quieras. Te exportamos tus conversaciones y datos en CSV. Sin penalización, sin papeleo. Es tu número y tus pacientes, siempre.',
        en: 'Cancel anytime. We export your conversations and data in CSV. No penalty, no paperwork. It\'s your number and your patients, always.',
      } as Bilingual,
    },
    {
      q: { es: '¿Pueden integrarse con mi sistema (Open Dental, Eaglesoft, etc.)?', en: 'Can it integrate with my system (Open Dental, Eaglesoft, etc.)?' } as Bilingual,
      a: {
        es: 'Sí, en todos los planes. Nos integramos con Google Calendar, Outlook, Open Dental y cualquier sistema de gestión que tenga una API disponible, con agenda por doctor.',
        en: 'Yes, on every plan. We integrate with Google Calendar, Outlook, Open Dental, and any practice management system that has an available API, with a calendar per doctor.',
      } as Bilingual,
    },
    {
      q: { es: '¿Cómo empiezo?', en: 'How do I get started?' } as Bilingual,
      a: {
        es: 'Agenda una demo de 25 minutos. Te enseño a Sofía trabajando con los casos reales de tu clínica, revisamos qué plan te queda y, si te convence, arrancamos el onboarding esa misma semana.',
        en: "Book a 25-minute demo. I'll show you Sofía working through your clinic's real cases, we'll figure out which plan fits, and if it convinces you we start onboarding that same week.",
      } as Bilingual,
    },
  ],
};

// ──────────────────────────────────────────────────────────────
// Section 9 — Founder Note
// ──────────────────────────────────────────────────────────────
export const founder = {
  greeting: { es: 'Hola, soy Lainie.', en: 'Hi, I\'m Lainie.' } as Bilingual,
  body: {
    es: 'Vivo en Tijuana. Construí VozClinic porque mi propia dentista perdía citas todas las semanas: pacientes que escribían a las 9pm y nadie contestaba hasta el día siguiente.\n\nSoy una persona, en tu ciudad, que sabe cómo trabajan las clínicas de aquí. Si me escribes, te contesto yo.',
    en: "I live in Tijuana. I built VozClinic because my own dentist was losing appointments every week: patients who messaged at 9pm and got no reply until the next day.\n\nI'm one person, in your city, who understands how clinics here actually work. If you message me, I reply.",
  } as Bilingual,
  credentials: [
    'PMP',
    'Six Sigma Black Belt',
    'CSM',
    { es: '20+ años PM empresarial', en: '20+ yrs enterprise PM' } as Bilingual,
  ],
  highlight: {
    es: 'Si decides trabajar conmigo, te dedico el tiempo que sea necesario para que esto funcione para tu clínica.',
    en: "If you decide to work with me, I'll spend whatever time it takes to make this work for your clinic.",
  } as Bilingual,
  signature: 'Lainie Mayfield, fundadora / founder',
  cta: { es: 'Escríbeme a WhatsApp →', en: 'Message me on WhatsApp →' } as Bilingual,
  photoAlt: 'Lainie Mayfield, fundadora de VozClinic',
};

// ──────────────────────────────────────────────────────────────
// Section 10 — Final CTA
// ──────────────────────────────────────────────────────────────
export const finalCta = {
  title: { es: 'Cada paciente merece una respuesta.', en: 'Every patient deserves an answer.' } as Bilingual,
  sub: {
    es: 'Agenda una llamada de 25 minutos. Te enseño a Sofía contestando los casos reales de tu clínica, en español e inglés, y decides desde ahí.',
    en: "Book a 25-minute call. I'll show you Sofía handling your clinic's real cases, in Spanish and English, and you decide from there.",
  } as Bilingual,
  ctaDemo: { es: 'Agenda una llamada de demo', en: 'Book a demo call' } as Bilingual,
  ctaWhatsapp: { es: 'Escríbeme por WhatsApp', en: 'Message me on WhatsApp' } as Bilingual,
};

// ──────────────────────────────────────────────────────────────
// Section 11 — Footer
// ──────────────────────────────────────────────────────────────
export const footerData = {
  tagline: { es: 'Hecho con ☕ en Tijuana.', en: 'Made with ☕ in Tijuana.' } as Bilingual,
  product: {
    label: { es: 'Producto', en: 'Product' } as Bilingual,
    links: [
      { label: { es: 'Cómo funciona', en: 'How it works' } as Bilingual, href: '/#como-funciona' },
      { label: { es: 'Precios', en: 'Pricing' } as Bilingual, href: '/#precios' },
      { label: { es: 'Canales y complementos', en: 'Channels & add-ons' } as Bilingual, href: { es: '/canales/', en: '/channels/' } as Bilingual },
      { label: { es: 'Recepcionista virtual bilingüe', en: 'Bilingual virtual receptionist' } as Bilingual, href: { es: '/recepcionista-virtual-bilingue/', en: '/en/bilingual-virtual-receptionist/' } as Bilingual },
      { label: { es: 'Servicio de contestación dental', en: 'Dental answering service' } as Bilingual, href: { es: '/servicio-de-contestacion-dental/', en: '/en/dental-answering-service/' } as Bilingual },
      { label: { es: 'Demo', en: 'Demo' } as Bilingual, href: '/#sofia' },
      { label: { es: 'FAQ', en: 'FAQ' } as Bilingual, href: '/#faq' },
    ],
  },
  legal: {
    label: { es: 'Legal', en: 'Legal' } as Bilingual,
    links: [
      { label: { es: 'Aviso de privacidad', en: 'Privacy notice' } as Bilingual, href: { es: '/aviso-de-privacidad/', en: '/privacy/' } as Bilingual },
      { label: { es: 'Términos', en: 'Terms' } as Bilingual, href: { es: '/terminos/', en: '/terms/' } as Bilingual },
      { label: { es: 'LFPDPPP', en: 'LFPDPPP' } as Bilingual, href: '/aviso-de-privacidad/' },
    ],
  },
  company: {
    label: { es: 'Empresa', en: 'Company' } as Bilingual,
    links: [
      { label: { es: 'Sobre nosotros', en: 'About us' } as Bilingual, href: '#' },
      { label: { es: 'Blog', en: 'Blog' } as Bilingual, href: '/blog/' },
      { label: { es: 'Contacto', en: 'Contact' } as Bilingual, href: { es: '/#contacto', en: '/en/#contacto' } as Bilingual },
    ],
  },
};

// Sofía's demo lines: patients and clinic owners can try her by phone or
// WhatsApp, not only in the browser. +52 663 315 4686 elsewhere on the site is
// Lainie's own WhatsApp, not a Sofía line.
export const sofiaLines = {
  heading: { es: '¿Prefieres probarla por teléfono o WhatsApp?', en: 'Rather try her by phone or WhatsApp?' } as Bilingual,
  lines: [
    { label: { es: 'Llamar (EE. UU.)', en: 'Call (US)' } as Bilingual, display: '+1 (619) 775-1668', href: 'tel:+16197751668' },
    { label: { es: 'WhatsApp', en: 'WhatsApp' } as Bilingual, display: '+1 (619) 379-9701', href: 'https://wa.me/16193799701' },
    { label: { es: 'Llamar (México)', en: 'Call (Mexico)' } as Bilingual, display: '+52 664 913 7255', href: 'tel:+526649137255' },
  ],
};
