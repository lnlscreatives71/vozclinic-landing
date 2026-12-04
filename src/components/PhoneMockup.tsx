import Icon from './Icon';

/* A WhatsApp-style conversation drawn in VozClinic tokens, not WhatsApp's
   own greens. Every text size is 11px or more and every text color passes
   WCAG AA (4.5:1) on the surface it sits on. Copy is unchanged. */

const SCREEN_H = 632;
const HEADER_H = 84;
const INPUT_H = 52;

function Bubble({ from, time, children }: { from: 'patient' | 'sofia'; time: string; children: React.ReactNode }) {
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
          {sofia ? (
            <span className="text-teal-dark" aria-hidden="true">✓✓</span>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default function PhoneMockup() {
  return (
    <div className="relative mx-auto" style={{ width: 285, maxWidth: '100%' }}>

      {/* Phone outer frame */}
      <div className="relative rounded-[44px] bg-charcoal p-[10px] shadow-float">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-charcoal rounded-b-lg z-10" />

        {/* Screen */}
        <div className="rounded-[36px] overflow-hidden bg-offwhite" style={{ height: SCREEN_H }}>
          {/* Chat header */}
          <div className="bg-teal-dark pt-8 pb-3 px-4 flex items-center gap-3" style={{ height: HEADER_H }}>
            <div className="flex items-center gap-2.5 flex-1 min-w-0">
              <img
                src="/img/sofia-bust-160.webp"
                width={160}
                height={160}
                alt=""
                className="w-9 h-9 rounded-full bg-white shrink-0"
              />
              <div className="min-w-0">
                <p className="text-white font-semibold text-sm leading-tight truncate">
                  Sofía · VozClinic
                </p>
                <p className="text-white text-[11px] mt-0.5">En línea · Siempre</p>
              </div>
            </div>
            <div className="flex gap-3 text-white text-xs shrink-0" aria-hidden="true">
              <Icon name="phone" className="w-4 h-4" />
              <span>⋮</span>
            </div>
          </div>

          {/* Chat messages */}
          <div className="p-3 space-y-2.5 overflow-hidden" style={{ height: SCREEN_H - HEADER_H - INPUT_H }}>
            <div className="flex justify-center">
              <span className="text-[11px] font-semibold text-gray-600 bg-white border border-gray-200 rounded-full px-3 py-0.5">
                HOY · 10:47 PM
              </span>
            </div>

            <Bubble from="patient" time="10:47 PM">
              Hola, ¿tienen cita mañana para limpieza? Vengo de San Diego.
            </Bubble>
            <Bubble from="sofia" time="10:47 PM">
              ¡Hola! Sí, tenemos disponibilidad mañana a las 11:00 AM o 2:30 PM con la Dra. Ruiz. ¿Cuál le acomoda? Le envío la ubicación y un mapa para cruzar por San Ysidro 🗺️
            </Bubble>
            <Bubble from="patient" time="10:48 PM">
              Las 2:30 está perfecto.
            </Bubble>
            <Bubble from="sofia" time="10:48 PM">
              Listo ✅ Cita confirmada para mañana 2:30 PM con la Dra. Ruiz. Le mandaré recordatorio 24h y 2h antes. ¿Algo más?
            </Bubble>
          </div>

          {/* Input bar */}
          <div className="bg-white border-t border-gray-200 px-3 flex items-center gap-2" style={{ height: INPUT_H }} aria-hidden="true">
            <div className="flex-1 bg-offwhite border border-gray-200 rounded-full px-4 py-1.5 text-[11px] text-gray-600">
              Mensaje
            </div>
            <div className="w-8 h-8 rounded-full bg-teal-dark flex items-center justify-center text-white">
              <Icon name="send" className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>

      {/* Floating badge: response time */}
      <div className="absolute -left-8 top-24 bg-white rounded-lg px-3 py-2 shadow-float border border-gray-200" style={{ minWidth: 136 }}>
        <div className="flex items-center gap-2">
          <span className="text-teal-dark"><Icon name="zap" className="w-5 h-5" /></span>
          <div>
            <p className="text-[12px] font-bold text-charcoal leading-none">Respuesta</p>
            <p className="text-[12px] text-teal-dark font-semibold mt-1 leading-none">&lt; 2 segundos</p>
          </div>
        </div>
      </div>

      {/* Floating badge: 24/7 */}
      <div className="absolute -right-6 bottom-28 bg-teal-dark rounded-lg px-3 py-2 shadow-float" style={{ minWidth: 108 }}>
        <p className="text-white text-[12px] font-bold leading-none">24/7 Activo</p>
        <p className="text-white text-[11px] mt-1 leading-none">sin días libres</p>
      </div>
    </div>
  );
}
