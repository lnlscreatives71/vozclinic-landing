import {
  MiniScreen,
  MiniHeader,
  MiniRow,
  MiniBubble,
  MiniCheck,
} from '../components/MiniUI';

/* Product fragments for /funciones/seguros/ and /en/features/insurance/: one
   per capability card and one per step of the cross-border flow. Lines a
   patient reads are clinic dialogue, so they use usted. Policy details are
   masked examples; no insurer is named. */

export const insuranceCapabilityVisuals = {
  collects: (
    <MiniScreen>
      <MiniHeader icon="shield-check" label={{ es: 'Datos del seguro', en: 'Insurance details' }} />
      <MiniCheck label={{ es: 'Plan', en: 'Plan' }} value={{ es: 'PPO dental', en: 'Dental PPO' }} />
      <MiniCheck label={{ es: 'Póliza', en: 'Policy' }} value={{ es: '••• 4821', en: '••• 4821' }} />
      <MiniCheck label={{ es: 'Titular', en: 'Holder' }} value={{ es: 'El paciente', en: 'The patient' }} />
    </MiniScreen>
  ),
  coverage: (
    <MiniScreen>
      <MiniBubble from="patient" text={{ es: '¿Aceptan mi seguro dental?', en: 'Do you take my dental insurance?' }} />
      <MiniBubble
        from="sofia"
        text={{
          es: 'Aceptamos planes PPO. Nuestro equipo confirma su cobertura antes de la cita.',
          en: 'We accept PPO plans. Our team confirms your coverage before the visit.',
        }}
      />
    </MiniScreen>
  ),
  intake: (
    <MiniScreen>
      <MiniHeader icon="clipboard-list" label={{ es: 'Intake', en: 'Intake' }} />
      <MiniCheck label={{ es: 'Historial', en: 'History' }} value={{ es: 'Completo', en: 'Complete' }} />
      <MiniCheck label={{ es: 'Alergias', en: 'Allergies' }} value={{ es: 'Ninguna', en: 'None' }} />
      <MiniCheck label={{ es: 'Medicamentos', en: 'Medications' }} value={{ es: 'Registrados', en: 'Recorded' }} />
      <MiniCheck label={{ es: 'Motivo', en: 'Reason' }} value={{ es: 'Implante', en: 'Implant' }} />
    </MiniScreen>
  ),
  // The card is about answering US patients in English, so the exchange is in
  // English on both pages.
  usPatients: (
    <MiniScreen>
      <MiniHeader icon="plane" label={{ es: 'Paciente de San Diego', en: 'Patient in San Diego' }} />
      <MiniBubble from="patient" text={{ es: 'How long is the wait at the border?', en: 'How long is the wait at the border?' }} />
      <MiniBubble
        from="sofia"
        text={{
          es: 'It varies by time of day. I’ll send you our directions and parking tips.',
          en: 'It varies by time of day. I’ll send you our directions and parking tips.',
        }}
      />
    </MiniScreen>
  ),
  escalates: (
    <MiniScreen>
      <MiniHeader icon="siren" label={{ es: 'Pasó a tu equipo', en: 'Handed to your team' }} />
      <MiniRow lead={{ es: 'Caso', en: 'Case' }} text={{ es: 'Pregunta fuera de guion sobre un reembolso', en: 'Off-script question about a refund' }} />
      <MiniRow text={{ es: 'Conversación completa adjunta', en: 'Full conversation attached' }} status={{ es: '✓', en: '✓' }} tone="active" />
    </MiniScreen>
  ),
  verifies: (
    <MiniScreen>
      <MiniHeader icon="phone" label={{ es: 'Llamada a la aseguradora', en: 'Call to the insurer' }} />
      <MiniCheck label={{ es: 'Beneficios', en: 'Benefits' }} value={{ es: 'Confirmados', en: 'Confirmed' }} />
      <MiniCheck label={{ es: 'Vigencia', en: 'Eligibility' }} value={{ es: 'Activa', en: 'Active' }} />
      <MiniCheck label={{ es: 'Reclamación', en: 'Claim' }} value={{ es: 'En proceso', en: 'In progress' }} />
    </MiniScreen>
  ),
};

export const insuranceStepVisuals = [
  <MiniScreen key="asks">
    <MiniHeader icon="message-circle" label={{ es: 'WhatsApp · 9:04 PM', en: 'WhatsApp · 9:04 PM' }} />
    <MiniBubble from="patient" text={{ es: 'Do you take my insurance?', en: 'Do you take my insurance?' }} />
    <MiniBubble
      from="sofia"
      text={{ es: 'We accept PPO plans. May I have your policy number?', en: 'We accept PPO plans. May I have your policy number?' }}
    />
  </MiniScreen>,
  <MiniScreen key="file">
    <MiniHeader icon="clipboard-list" label={{ es: 'Expediente', en: 'Patient file' }} />
    <MiniCheck label={{ es: 'Póliza', en: 'Policy' }} value={{ es: 'Registrada', en: 'Recorded' }} />
    <MiniCheck label={{ es: 'Historial', en: 'History' }} value={{ es: 'Completo', en: 'Complete' }} />
    <MiniCheck label={{ es: 'Intake', en: 'Intake' }} value={{ es: 'Completo', en: 'Complete' }} />
  </MiniScreen>,
  <MiniScreen key="confirms">
    <MiniRow
      lead={{ es: 'Vie 10:00', en: 'Fri 10:00' }}
      text={{ es: 'Valoración de implante', en: 'Implant consultation' }}
      status={{ es: 'Confirmada', en: 'Confirmed' }}
      tone="active"
    />
    <MiniHeader icon="shield-check" label={{ es: 'Cobertura revisada por tu equipo', en: 'Coverage checked by your team' }} />
  </MiniScreen>,
];
