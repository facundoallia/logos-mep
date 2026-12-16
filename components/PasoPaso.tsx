import { CheckCircle2, Timer } from 'lucide-react';

const requisitos = [
  'Cuenta bancaria en pesos y dólares a tu nombre',
  'Cuenta comitente en un broker local (apertura gratuita y digital)',
  'CBU en dólares cargado en tu cuenta comitente',
];

const pasos = [
  {
    n: 1,
    title: 'Abrí tu cuenta comitente',
    desc: 'Si no tenés cuenta en un broker, abrí una. El trámite es gratuito, completamente online y lleva menos de 10 minutos: completás un formulario, verificás tu identidad con DNI y listo.',
    extra: 'Es gratis y 100% online',
  },
  {
    n: 2,
    title: 'Transferí pesos a tu cuenta comitente',
    desc: 'Desde tu homebanking o billetera virtual, hacé una transferencia en pesos a tu cuenta comitente. La transferencia debe ser desde una cuenta de la cual sos titular o cotitular.',
  },
  {
    n: 3,
    title: 'Comprá el bono en pesos',
    desc: 'En la plataforma del broker, comprás el bono AL30 (Bono soberano ley local, vencimiento 2030). Elegís plazo Contado Inmediato (CI) o 24 horas y completás la compra.',
  },
  {
    n: 4,
    title: 'Vendé el bono en dólares',
    desc: 'Una vez acreditado el bono en tu cuenta, lo vendés en su versión en dólares: el AL30D. Elegís plazo CI (los dólares quedan disponibles en el momento) o 24hs (al día hábil siguiente) y confirmás la venta.',
  },
  {
    n: 5,
    title: 'Recibís los dólares',
    desc: 'Los dólares quedan en tu cuenta comitente. Desde ahí podés transferirlos a tu cuenta bancaria en dólares (caja de ahorro en USD). La transferencia al banco puede demorar hasta 24 horas hábiles.',
  },
];

export function PasoPaso() {
  return (
    <section id="paso-a-paso" style={{ background: 'var(--logos-bg-section)', padding: '80px 0' }}>
      <div style={{ maxWidth: 800, margin: '0 auto', padding: '0 24px' }}>
        <h2 style={{ fontSize: 36, fontWeight: 700, color: 'var(--logos-text-primary)', margin: '0 0 8px', letterSpacing: '-0.02em' }}>
          Cómo comprar dólar MEP paso a paso
        </h2>
        <p style={{ fontSize: 16, color: 'var(--logos-text-secondary)', margin: '0 0 36px' }}>
          Desde abril de 2025, sin parking obligatorio, la operación completa puede ejecutarse en el mismo día hábil.
        </p>

        {/* Requisitos */}
        <div style={{ marginBottom: 36 }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--logos-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 12px' }}>
            Requisitos previos
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {requisitos.map((r) => (
              <div
                key={r}
                style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  background: 'var(--logos-green-bg)',
                  color: 'var(--logos-green-text)',
                  padding: '8px 14px',
                  borderRadius: 2,
                  fontSize: 13,
                  fontWeight: 500,
                }}
              >
                <CheckCircle2 size={14} />
                {r}
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div style={{ position: 'relative' }}>
          {/* Vertical line */}
          <div
            style={{
              position: 'absolute',
              left: 19,
              top: 20,
              bottom: 20,
              width: 2,
              background: 'var(--logos-gold)',
            }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {pasos.map((p) => (
              <div key={p.n} style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
                {/* Number circle */}
                <div style={{
                  flexShrink: 0,
                  width: 40, height: 40,
                  borderRadius: '50%',
                  background: 'var(--logos-navy)',
                  color: 'var(--logos-gold)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 700, fontSize: 16,
                  zIndex: 1,
                  border: '2px solid var(--logos-gold)',
                }}>
                  {p.n}
                </div>
                {/* Content */}
                <div style={{
                  flex: 1,
                  background: '#fff',
                  border: '1px solid var(--logos-border)',
                  borderRadius: 4,
                  padding: '18px 20px',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
                  marginBottom: 4,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                    <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--logos-text-primary)', margin: 0 }}>
                      {p.title}
                    </h3>
                    {p.extra && (
                      <span style={{
                        fontSize: 11, fontWeight: 600,
                        background: 'var(--logos-blue-info-bg)',
                        color: 'var(--logos-blue-info)',
                        padding: '3px 10px', borderRadius: 2,
                      }}>
                        {p.extra}
                      </span>
                    )}
                  </div>
                  <p style={{ fontSize: 14, color: 'var(--logos-text-secondary)', lineHeight: 1.65, margin: '8px 0 0' }}>
                    {p.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Badge final */}
        <div style={{ marginTop: 28, display: 'flex', justifyContent: 'center' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10,
            background: 'var(--logos-gold)', color: 'var(--logos-navy)',
            padding: '12px 24px', borderRadius: 2, fontWeight: 700, fontSize: 15,
          }}>
            <Timer size={18} />
            Las dos órdenes se pueden dar el mismo día hábil
          </div>
        </div>
      </div>
    </section>
  );
}
