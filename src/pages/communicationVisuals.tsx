import {
  MiniScreen,
  MiniHeader,
  MiniRow,
  MiniBubble,
  MiniReplies,
} from '../components/MiniUI';

/* Product fragments for /funciones/comunicacion/ and
   /en/features/communication/: one per capability card and one per step of
   the reactivation flow. Lines a patient reads are clinic dialogue, so they
   use usted. Names are invented examples; no counts or rates, so nothing
   reads as a results claim. */

export const communicationCapabilityVisuals = {
  reactivation: (
    <MiniScreen>
      <MiniHeader icon="repeat" label={{ es: 'Pacientes inactivos', en: 'Inactive patients' }} />
      <MiniBubble
        from="sofia"
        text={{
          es: 'Hola Laura, ya pasó un año de su última visita. ¿Le aparto una revisión?',
          en: 'Hi Laura, it’s been a year since your last visit. Shall I hold a check-up for you?',
        }}
      />
      <MiniRow
        lead="Laura M."
        text={{ es: 'Revisión · Jueves', en: 'Check-up · Thursday' }}
        status={{ es: 'Agendada ✓', en: 'Booked ✓' }}
        tone="active"
      />
    </MiniScreen>
  ),
  recall: (
    <MiniScreen>
      <MiniHeader icon="bell-ring" label={{ es: 'Recall · Ya les toca', en: 'Recall · Now due' }} />
      <MiniRow lead="Carlos R." text={{ es: 'Limpieza', en: 'Cleaning' }} status={{ es: 'Avisado ✓', en: 'Notified ✓' }} />
      <MiniRow lead="María T." text={{ es: 'Retoque', en: 'Touch-up' }} status={{ es: 'Avisada ✓', en: 'Notified ✓' }} />
      <MiniRow
        lead="Jorge P."
        text={{ es: 'Revisión anual', en: 'Yearly check' }}
        status={{ es: 'Agendó ✓', en: 'Booked ✓' }}
        tone="active"
      />
    </MiniScreen>
  ),
  followUps: (
    <MiniScreen>
      <MiniBubble
        from="sofia"
        text={{ es: '¿Cómo se ha sentido después de su tratamiento?', en: 'How have you been feeling since your treatment?' }}
      />
      <MiniBubble from="patient" text={{ es: 'Bien, solo un poco de sensibilidad.', en: 'Good, just a little sensitivity.' }} />
      <MiniHeader icon="bell-ring" label={{ es: 'Avisado a tu equipo', en: 'Your team was told' }} />
    </MiniScreen>
  ),
  promotions: (
    <MiniScreen>
      <MiniHeader icon="gift" label={{ es: 'Promoción de diciembre', en: 'December promotion' }} />
      <MiniBubble
        from="patient"
        text={{ es: '¿La promoción aplica para el sábado?', en: 'Does the promotion apply on Saturday?' }}
      />
      <MiniBubble
        from="sofia"
        text={{ es: 'Sí, tengo sábado a las 11:00 AM. ¿Se lo aparto?', en: 'Yes, I have Saturday at 11:00 AM. Shall I hold it?' }}
      />
      <MiniReplies options={[{ es: 'Sí, apártelo', en: 'Yes, hold it' }]} />
    </MiniScreen>
  ),
  // The two bubbles show the switch itself, so they read the same on both pages.
  bilingual: (
    <MiniScreen>
      <MiniHeader icon="languages" label={{ es: 'Idioma: español → inglés', en: 'Language: Spanish → English' }} />
      <MiniBubble from="patient" text={{ es: 'Sorry, can we do this in English?', en: 'Sorry, can we do this in English?' }} />
      <MiniBubble
        from="sofia"
        text={{ es: 'Of course! Let’s find a time that works for you.', en: 'Of course! Let’s find a time that works for you.' }}
      />
    </MiniScreen>
  ),
  weeklyReport: (
    <MiniScreen>
      <MiniHeader icon="trending-up" label={{ es: 'Reporte semanal', en: 'Weekly report' }} />
      <MiniRow lead="Ana G." text={{ es: 'Agendó limpieza', en: 'Booked a cleaning' }} status={{ es: '✓', en: '✓' }} tone="active" />
      <MiniRow lead="Luis M." text={{ es: 'Respondió, decide la fecha', en: 'Replied, choosing a date' }} />
      <MiniRow lead="Karen P." text={{ es: 'Pide hablar con una persona', en: 'Asked for a person' }} />
    </MiniScreen>
  ),
};

export const communicationStepVisuals = [
  <MiniScreen key="list">
    <MiniHeader icon="clipboard-list" label={{ es: 'Tu lista · Pacientes inactivos', en: 'Your list · Inactive patients' }} />
    <MiniRow lead="Laura M." text={{ es: 'Última visita: hace 12 meses', en: 'Last visit: 12 months ago' }} />
    <MiniRow lead="Diego S." text={{ es: 'Última visita: hace 9 meses', en: 'Last visit: 9 months ago' }} />
  </MiniScreen>,
  <MiniScreen key="talk">
    <MiniBubble
      from="sofia"
      text={{
        es: 'Hola Diego, le escribe Sofía de la clínica. Ya le toca su limpieza. ¿Le busco un espacio?',
        en: 'Hi Diego, this is Sofía from the clinic. Your cleaning is due. Shall I find you a time?',
      }}
    />
    <MiniBubble from="patient" text={{ es: 'Sí, ¿tiene algo el martes?', en: 'Yes, anything on Tuesday?' }} />
  </MiniScreen>,
  <MiniScreen key="fills">
    <MiniRow
      lead={{ es: 'Mar 9:30', en: 'Tue 9:30' }}
      text={{ es: 'Diego S. · Limpieza', en: 'Diego S. · Cleaning' }}
      status={{ es: 'Agendado ✓', en: 'Booked ✓' }}
      tone="active"
    />
    <MiniRow lead="Karen P." text={{ es: 'Pide a una persona', en: 'Asked for a person' }} status={{ es: 'Con tu equipo', en: 'With your team' }} />
  </MiniScreen>,
];
