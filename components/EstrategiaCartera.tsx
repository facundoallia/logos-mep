import { ArrowRight } from 'lucide-react';

const usos = [
  { titulo: 'Cobertura cambiaria', desc: 'Mantener una proporción del patrimonio en dólares protege contra devaluaciones. En Argentina, la dolarización parcial de la cartera es una estrategia de gestión de riesgo básica.' },
  { titulo: 'Reserva de liquidez en moneda dura', desc: 'Tener dólares líquidos en cuenta bancaria local da flexibilidad para aprovechar oportunidades en activos dolarizados: bonos hard dollar, acciones con cotización en USD, CEDEARs, obligaciones negociables.' },
  { titulo: 'Diversificación de instrumentos', desc: 'Los dólares obtenidos por MEP pueden luego invertirse en bonos soberanos en dólares, ONs corporativas, CEDEARs o fondos comunes en USD. El MEP es el punto de entrada, no el destino final.' },
  { titulo: 'Planificación de gastos futuros', desc: 'Si sabés que vas a tener gastos en dólares (viaje, compra de un bien, universidad), el MEP permite fijar hoy el tipo de cambio al que comprás, reduciendo la incertidumbre.' },
];

const destinos = ['Bonos hard dollar (GD/AL)', 'ONs corporativas USD', 'CEDEARs', 'Fondos comunes en USD', 'Caja de ahorro USD'];

export function EstrategiaCartera() {
  return (
    <section style={{ background: 'var(--logos-bg-section)', padding: '80px 0' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
        <h2 style={{ fontSize: 36, fontWeight: 700, color: 'var(--logos-text-primary)', margin: '0 0 8px', letterSpacing: '-0.02em' }}>
          El MEP dentro de tu estrategia patrimonial
        </h2>
        <p style={{ fontSize: 16, color: 'var(--logos-text-secondary)', margin: '0 0 40px', maxWidth: 640 }}>
          El MEP no es solo una forma de comprar dólares. En una estrategia de inversión integral, la posición en dólares cumple funciones específicas.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 36 }} className="estrategia-grid">
          {usos.map(({ titulo, desc }) => (
            <div key={titulo} style={{
              background: '#fff',
              border: '1px solid var(--logos-border)',
              borderRadius: 4,
              padding: '20px 20px',
              boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
            }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--logos-navy)', margin: '0 0 8px' }}>{titulo}</h3>
              <p style={{ fontSize: 14, color: 'var(--logos-text-secondary)', lineHeight: 1.65, margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>

        {/* MEP as gateway diagram */}
        <div style={{
          background: '#fff', border: '1px solid var(--logos-border)',
          borderRadius: 4, padding: '24px 28px',
        }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--logos-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 16px' }}>
            MEP como puerta de entrada a instrumentos dolarizados
          </p>
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <div style={{
              background: 'var(--logos-navy)', color: 'var(--logos-gold)',
              fontWeight: 700, fontSize: 15, padding: '10px 20px', borderRadius: 2,
            }}>
              Dólar MEP
            </div>
            <ArrowRight size={20} color="var(--logos-gold)" />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {destinos.map((d) => (
                <span key={d} style={{
                  background: 'var(--logos-bg-section)',
                  border: '1px solid var(--logos-border)',
                  borderRadius: 2, padding: '8px 14px',
                  fontSize: 13, fontWeight: 600, color: 'var(--logos-text-primary)',
                }}>
                  {d}
                </span>
              ))}
            </div>
          </div>
          <p style={{ fontSize: 13, color: 'var(--logos-text-muted)', marginTop: 14, marginBottom: 0 }}>
            En Logos trabajamos el MEP como un componente dentro de una estrategia patrimonial, no como una operación aislada.
          </p>
        </div>

        <style>{`
          @media (max-width: 640px) {
            .estrategia-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  );
}
