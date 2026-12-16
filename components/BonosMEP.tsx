import { Star } from 'lucide-react';
import { Implicito } from './Implicito';

export function BonosMEP() {
  return (
    <section style={{ background: 'var(--logos-bg)', padding: '80px 0' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <h2 style={{ fontSize: 36, fontWeight: 700, color: 'var(--logos-text-primary)', margin: '0 0 8px', letterSpacing: '-0.02em' }}>
          ¿Qué bono usar para operar MEP?
        </h2>
        <p style={{ fontSize: 16, color: 'var(--logos-text-secondary)', margin: '0 0 40px', maxWidth: 640 }}>
          La elección del bono afecta el spread y el precio efectivo que obtenés. En la mayoría de los casos la respuesta es simple.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, maxWidth: 800 }} className="bonos-grid">
          {/* AL30 - featured */}
          <div style={{
            background: '#fff',
            border: '2px solid var(--logos-gold)',
            borderRadius: 4,
            padding: '28px 24px',
            position: 'relative',
            boxShadow: '0 4px 20px rgba(201,169,110,0.15)',
          }}>
            <div style={{
              position: 'absolute', top: -12, right: 16,
              background: 'var(--logos-gold)', color: 'var(--logos-navy)',
              fontSize: 11, fontWeight: 700, padding: '3px 12px',
              borderRadius: 2, letterSpacing: '0.05em',
              display: 'flex', alignItems: 'center', gap: 4,
            }}>
              <Star size={11} fill="currentColor" /> RECOMENDADO
            </div>
            <div style={{ fontSize: 26, fontWeight: 800, color: 'var(--logos-text-primary)', marginBottom: 4 }}>AL30 / AL30D</div>
            <div style={{ fontSize: 13, color: 'var(--logos-text-muted)', marginBottom: 20 }}>Ley argentina · Vencimiento 2030</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                'Mayor liquidez del mercado',
                'Mejor spread compra/venta',
                'Es el bono con más operaciones en el mercado',
                'Primera opción para cualquier monto',
              ].map((b) => (
                <li key={b} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'var(--logos-text-secondary)' }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--logos-gold)', flexShrink: 0 }} />
                  {b}
                </li>
              ))}
            </ul>
            <Implicito bono="AL30" />
          </div>

          {/* GD30 */}
          <div style={{
            background: '#fff',
            border: '1px solid var(--logos-border)',
            borderRadius: 4,
            padding: '28px 24px',
            boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
          }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: 'var(--logos-text-primary)', marginBottom: 4 }}>GD30 / GD30D</div>
            <div style={{ fontSize: 13, color: 'var(--logos-text-muted)', marginBottom: 20 }}>Ley extranjera · Vencimiento 2030</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                'Segunda alternativa en liquidez',
                'Buena opción en condiciones de mercado inusuales',
                'Misma operatoria que AL30',
                'Jurisdicción legal de Nueva York',
              ].map((b) => (
                <li key={b} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'var(--logos-text-secondary)' }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--logos-border-strong)', flexShrink: 0 }} />
                  {b}
                </li>
              ))}
            </ul>
            <Implicito bono="GD30" />
          </div>
        </div>

        <p style={{ fontSize: 13, color: 'var(--logos-text-muted)', marginTop: 20, maxWidth: 640, lineHeight: 1.6 }}>
          También están disponibles AL29, AE38, GD35 y GD38, pero AL30 y GD30 concentran la mayor parte de la operatoria.
          Para montos grandes, consultá con un asesor sobre la profundidad del libro en ese momento.
        </p>

        <style>{`
          @media (max-width: 600px) {
            .bonos-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  );
}
