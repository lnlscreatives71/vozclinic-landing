import {
  MiniScreen,
  MiniHeader,
  MiniRow,
  MiniBubble,
  MiniReplies,
  MiniCheck,
  MiniArrow,
} from '../components/MiniUI';

/* Product fragments for /funciones/agenda/ and /en/features/scheduling/: one
   per capability card and one per step of the reminder sequence. Lines a
   patient reads are clinic dialogue, so they use usted. */

export const agendaCapabilityVisuals = {
  books: (
    <MiniScreen>
      <MiniHeader icon="calendar-days" label={{ es: 'Viernes · Dra. Ruiz', en: 'Friday · Dr. Ruiz' }} />
      <MiniRow lead="10:00" text={{ es: 'Limpieza', en: 'Cleaning' }} />
      <MiniRow lead="12:30" text={{ es: 'Revisión', en: 'Check-up' }} />
      <MiniRow
        lead="4:30"
        text={{ es: 'Valoración de carillas', en: 'Veneers consultation' }}
        status={{ es: 'Nueva ✓', en: 'New ✓' }}
        tone="active"
      />
    </MiniScreen>
  ),
  qualifies: (
    <MiniScreen>
      <MiniHeader icon="clipboard-list" label={{ es: 'Antes de agendar', en: 'Before booking' }} />
      <MiniCheck label={{ es: 'Tratamiento', en: 'Treatment' }} value={{ es: 'Carillas', en: 'Veneers' }} />
      <MiniCheck label={{ es: 'Urgencia', en: 'Urgency' }} value={{ es: 'Esta semana', en: 'This week' }} />
      <MiniCheck label={{ es: 'Idioma', en: 'Language' }} value={{ es: 'Inglés', en: 'English' }} />
    </MiniScreen>
  ),
  reminders: (
    <MiniScreen>
      <MiniBubble
        from="sofia"
        text={{
          es: 'Le recordamos su cita mañana a las 4:30 PM. ¿La confirma?',
          en: 'A reminder of your visit tomorrow at 4:30 PM. Can you confirm?',
        }}
      />
      <MiniReplies options={[{ es: 'Confirmo', en: 'Confirm' }, { es: 'Cambiar', en: 'Change' }]} />
    </MiniScreen>
  ),
  reschedules: (
    <MiniScreen>
      <MiniRow lead={{ es: 'Jue 10:00', en: 'Thu 10:00' }} text={{ es: 'Valoración', en: 'Consultation' }} tone="muted" />
      <MiniArrow />
      <MiniRow
        lead={{ es: 'Vie 12:00', en: 'Fri 12:00' }}
        text={{ es: 'Valoración', en: 'Consultation' }}
        status={{ es: 'Movida ✓', en: 'Moved ✓' }}
        tone="active"
      />
      <MiniHeader icon="bell-ring" label={{ es: 'Equipo avisado', en: 'Team notified' }} />
    </MiniScreen>
  ),
  fillsGaps: (
    <MiniScreen>
      <MiniRow lead="3:00" text={{ es: 'Cancelada', en: 'Cancelled' }} tone="muted" />
      <MiniBubble
        from="sofia"
        text={{
          es: 'Se liberó un espacio hoy a las 3:00 PM. ¿Lo quiere?',
          en: 'A slot opened today at 3:00 PM. Would you like it?',
        }}
      />
      <MiniRow
        lead="3:00"
        text={{ es: 'Paciente en espera', en: 'Waitlist patient' }}
        status={{ es: 'Aceptó ✓', en: 'Accepted ✓' }}
        tone="active"
      />
    </MiniScreen>
  ),
  sameDay: (
    <MiniScreen>
      <MiniHeader icon="calendar-clock" label={{ es: 'Hoy · 3 de 3 confirmadas', en: 'Today · 3 of 3 confirmed' }} />
      <MiniRow lead="9:00" text={{ es: 'Limpieza', en: 'Cleaning' }} status={{ es: '✓', en: '✓' }} />
      <MiniRow lead="11:30" text={{ es: 'Resina', en: 'Filling' }} status={{ es: '✓', en: '✓' }} />
      <MiniRow lead="2:00" text={{ es: 'Revisión', en: 'Check-up' }} status={{ es: '✓', en: '✓' }} />
    </MiniScreen>
  ),
};

export const agendaStepVisuals = [
  <MiniScreen key="week">
    <MiniBubble
      from="sofia"
      text={{
        es: 'Hola, su cita es el viernes a las 4:30 PM. ¿La confirma o prefiere moverla?',
        en: 'Hi, your visit is Friday at 4:30 PM. Confirm, or would you like to move it?',
      }}
    />
    <MiniReplies options={[{ es: 'Confirmo', en: 'Confirm' }, { es: 'Mover', en: 'Move' }]} />
  </MiniScreen>,
  <MiniScreen key="day">
    <MiniBubble
      from="sofia"
      text={{ es: 'Mañana a las 4:30 PM. ¿Sigue en pie?', en: 'Tomorrow at 4:30 PM. Still good?' }}
    />
    <MiniBubble from="patient" text={{ es: 'Sí, ahí estaré.', en: 'Yes, I’ll be there.' }} />
    <MiniRow lead="4:30" text={{ es: 'Valoración', en: 'Consultation' }} status={{ es: 'Confirmada', en: 'Confirmed' }} tone="active" />
  </MiniScreen>,
  <MiniScreen key="after">
    <MiniBubble
      from="sofia"
      text={{
        es: '¿Cómo se sintió después de su cita? Su próxima limpieza toca en 6 meses. ¿Se la aparto?',
        en: 'How are you feeling after your visit? Your next cleaning is due in 6 months. Shall I hold it?',
      }}
    />
    <MiniReplies options={[{ es: 'Sí, apártela', en: 'Yes, hold it' }]} />
  </MiniScreen>,
];
