import {
  MiniScreen,
  MiniHeader,
  MiniRow,
  MiniBubble,
  MiniReplies,
  MiniCheck,
} from '../components/MiniUI';

/* Product fragments for /soluciones/ and /en/solutions/, one per practice
   type (same order as `practices` in Solutions.tsx), and the call log for the
   receptionist page. Lines a patient reads are clinic dialogue, so they use
   usted. Names and times are invented examples. */

export const practiceVisuals = [
  // Dental: recall of overdue cleanings
  <MiniScreen key="dental">
    <MiniHeader icon="bell-ring" label={{ es: 'Recall · Limpiezas vencidas', en: 'Recall · Overdue cleanings' }} />
    <MiniRow lead="Carlos R." text={{ es: 'Limpieza', en: 'Cleaning' }} status={{ es: 'Avisado ✓', en: 'Notified ✓' }} />
    <MiniRow
      lead="Andrea L."
      text={{ es: 'Limpieza · Lun 9:00', en: 'Cleaning · Mon 9:00' }}
      status={{ es: 'Agendada ✓', en: 'Booked ✓' }}
      tone="active"
    />
  </MiniScreen>,
  // Med spa: touch-up reminder timed to the treatment
  <MiniScreen key="medspa">
    <MiniBubble
      from="sofia"
      text={{
        es: 'Hola Paola, ya le toca su retoque. ¿Le aparto el jueves a las 5:00 PM?',
        en: 'Hi Paola, your touch-up is due. Shall I hold Thursday at 5:00 PM?',
      }}
    />
    <MiniReplies options={[{ es: 'Sí, apártelo', en: 'Yes, hold it' }, { es: 'Otro día', en: 'Another day' }]} />
  </MiniScreen>,
  // Cosmetic surgery: a qualified lead, consultation booked
  <MiniScreen key="cosmetic">
    <MiniHeader icon="clipboard-list" label={{ es: 'Lead calificado', en: 'Qualified lead' }} />
    <MiniCheck label={{ es: 'Procedimiento', en: 'Procedure' }} value={{ es: 'Rinoplastia', en: 'Rhinoplasty' }} />
    <MiniCheck label={{ es: 'Idioma', en: 'Language' }} value={{ es: 'Inglés', en: 'English' }} />
    <MiniRow
      lead={{ es: 'Mié 11:00', en: 'Wed 11:00' }}
      text={{ es: 'Valoración', en: 'Consultation' }}
      status={{ es: 'Agendada ✓', en: 'Booked ✓' }}
      tone="active"
    />
  </MiniScreen>,
  // Fertility: a discreet answer and the first consultation
  <MiniScreen key="fertility">
    <MiniBubble from="patient" text={{ es: '¿Cuál es el primer paso?', en: 'What’s the first step?' }} />
    <MiniBubble
      from="sofia"
      text={{
        es: 'Una consulta inicial con el especialista. Tengo el martes a las 9:00 AM. ¿Se la aparto?',
        en: 'A first consultation with the specialist. I have Tuesday at 9:00 AM. Shall I hold it?',
      }}
    />
  </MiniScreen>,
];

// Receptionist page, "Answers 24/7": overnight calls and messages, none to voicemail.
export const answersVisual = (
  <MiniScreen>
    <MiniHeader icon="phone" label={{ es: 'Anoche', en: 'Last night' }} />
    <MiniRow lead="11:48 PM" text={{ es: 'Llamada', en: 'Call' }} status={{ es: 'Atendida ✓', en: 'Answered ✓' }} />
    <MiniRow lead="1:15 AM" text={{ es: 'WhatsApp', en: 'WhatsApp' }} status={{ es: 'Respondido ✓', en: 'Replied ✓' }} />
    <MiniRow lead="6:02 AM" text={{ es: 'Llamada', en: 'Call' }} status={{ es: 'Agendó ✓', en: 'Booked ✓' }} tone="active" />
  </MiniScreen>
);
