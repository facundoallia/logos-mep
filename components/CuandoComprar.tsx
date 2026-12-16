import { TrendingUp, Activity, User } from 'lucide-react';

const cards = [
  {
    icon: TrendingUp,
    title: 'Brecha con el oficial',
    desc: 'Si el MEP cotiza cerca del oficial (brecha menor al 3-5%), la relación precio/riesgo es excelente. Obtenés dólares legales, con comprobante, a casi el mismo precio que el tipo de cambio oficial. La brecha de hoy la ves en el cuadro de cotizaciones de arriba.',
  },
  {
    icon: Activity,
    title: 'Volatilidad del mercado de bonos',
    desc: 'El precio del MEP varía a lo largo del día. En momentos de alta volatilidad, los precios pueden moverse 1-2% en horas. Operar en horas de baja volatilidad puede mejorar el tipo de cambio efectivo.',
  },
  {
    icon: User,
    title: 'Tu situación personal',
    desc: 'Si tus pesos están en plazo fijo y están venciendo, comparar la tasa en pesos con lo que podría moverse el dólar te ayuda a decidir si renovar o dolarizar. Si tenés pesos sin uso, dolarizar con MEP es una forma de diversificar.',
  },
];

export function CuandoComprar() {
  return (
    <section style={{ background: 'var(--logos-navy)', padding: '80px 0' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
        <h2 style={{ fontSize: 36, fontWeight: 700, color: '#fff', margin: '0 0 8px', letterSpacing: '-0.02em' }}>
          ¿Cuándo conviene comprar MEP?
        </h2>
        <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.65)', margin: '0 0 40px', maxWidth: 600 }}>
          Esta es la pregunta que más valor agrega un asesor. No hay una respuesta única, pero hay criterios que guían la decisión.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }} className="cuando-grid">
          {cards.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              style={{
                background: 'var(--logos-navy-mid)',
                border: '1px solid rgba(201,169,110,0.25)',
                borderRadius: 4,
                padding: '24px 22px',
              }}
            >
              <div style={{
                width: 44, height: 44, borderRadius: 4,
                background: 'rgba(201,169,110,0.12)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 16,
              }}>
                <Icon size={22} color="var(--logos-gold)" />
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 700, color: '#fff', margin: '0 0 12px' }}>{title}</h3>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>

        <div style={{
          marginTop: 32, padding: '16px 24px',
          background: 'rgba(201,169,110,0.1)', border: '1px solid rgba(201,169,110,0.3)',
          borderRadius: 4, textAlign: 'center',
        }}>
          <span style={{ fontSize: 16, fontWeight: 600, color: 'var(--logos-gold)' }}>
            Un asesor puede orientarte sobre el momento exacto de entrada y el bono más conveniente.
          </span>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .cuando-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  );
}
