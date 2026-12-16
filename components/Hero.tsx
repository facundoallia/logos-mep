import { CotizacionWidget } from './CotizacionWidget';
import { Shield, DollarSign, Clock } from 'lucide-react';

const WA_URL =
  'https://wa.me/5493517414245?text=' +
  encodeURIComponent('Hola! Quiero dolarizarme con MEP y necesito asesoramiento de Logos Servicios Financieros.');

const chips = [
  { icon: Shield, text: 'Legal y regulado' },
  { icon: DollarSign, text: 'Sin tope de monto' },
  { icon: Clock, text: 'Sin parking (desde abr. 2025)' },
];

export function Hero() {
  return (
    <section
      style={{
        backgroundImage: "url('/dolar_mep.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '80px 0 64px',
      }}
    >
      {/* Navy overlay */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(10, 22, 40, 0.72)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', position: 'relative' }}>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0,1.2fr) minmax(0,1fr)',
            gap: 48,
            alignItems: 'center',
          }}
          className="hero-grid"
        >
          {/* Left column */}
          <div>
            <h1
              style={{
                fontSize: 'clamp(36px, 5vw, 54px)',
                fontWeight: 800,
                color: '#fff',
                lineHeight: 1.1,
                margin: '0 0 20px',
                letterSpacing: '-0.02em',
              }}
            >
              Dólar MEP: cómo dolarizarte en Argentina de forma legal
            </h1>

            <p
              style={{
                fontSize: 18,
                color: 'rgba(255,255,255,0.72)',
                lineHeight: 1.65,
                margin: '0 0 32px',
                maxWidth: 520,
              }}
            >
              Legal y sin tope de monto por norma. Asesoramiento personalizado para elegir el bono adecuado y entender las restricciones vigentes.
            </p>

            {/* Chips */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 36 }}>
              {chips.map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    padding: '7px 14px',
                    borderRadius: 2,
                    fontSize: 13,
                    color: '#fff',
                    fontWeight: 500,
                  }}
                >
                  <Icon size={14} color="var(--logos-gold)" />
                  {text}
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  background: 'var(--logos-gold)',
                  color: 'var(--logos-navy)',
                  padding: '14px 28px',
                  borderRadius: 2,
                  fontWeight: 700,
                  fontSize: 15,
                  textDecoration: 'none',
                  letterSpacing: '-0.01em',
                }}
              >
                Quiero dolarizarme
              </a>
              <a
                href="#paso-a-paso"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  background: 'transparent',
                  color: '#fff',
                  padding: '14px 28px',
                  borderRadius: 2,
                  fontWeight: 600,
                  fontSize: 15,
                  textDecoration: 'none',
                  border: '1px solid rgba(255,255,255,0.4)',
                }}
              >
                Ver cómo funciona
              </a>
            </div>
          </div>

          {/* Right column: widget */}
          <div>
            <CotizacionWidget />
            <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', textAlign: 'center', marginTop: 10 }}>
              Cotización orientativa. Operá con tu asesor para el mejor precio.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
