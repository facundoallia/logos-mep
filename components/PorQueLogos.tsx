import { Clock, BarChart2, Layers, BookOpen } from 'lucide-react';

const cards = [
  {
    icon: Clock,
    title: 'Timing en tiempo real',
    desc: 'Monitoreamos la cotización durante la rueda. Podemos orientarte sobre si esperar o ejecutar ahora para obtener el mejor tipo de cambio efectivo.',
  },
  {
    icon: BarChart2,
    title: 'Selección de bono',
    desc: 'En la mayoría de los casos el AL30 es la respuesta, pero hay momentos donde GD30 tiene mejor spread. Eso requiere conocimiento del libro de órdenes en tiempo real.',
  },
  {
    icon: Layers,
    title: 'Coordinación con tu cartera',
    desc: 'El MEP como parte de una estrategia, no una operación aislada. Si tenés bonos o acciones en cartera, hay formas de optimizar la operación sin costos adicionales.',
  },
  {
    icon: BookOpen,
    title: 'Regulación actualizada',
    desc: 'Las normas cambiarias en Argentina cambian con frecuencia. Siempre al día con las restricciones vigentes como la Comm A 8336, para que no cometas errores costosos.',
  },
];

export function PorQueLogos() {
  return (
    <section style={{ background: 'var(--logos-bg)', padding: '80px 0' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
        <h2 style={{ fontSize: 36, fontWeight: 700, color: 'var(--logos-text-primary)', margin: '0 0 8px', letterSpacing: '-0.02em' }}>
          Dolarizate con asesoramiento — lo que hace la diferencia
        </h2>
        <p style={{ fontSize: 16, color: 'var(--logos-text-secondary)', margin: '0 0 40px', maxWidth: 620 }}>
          Técnicamente cualquier persona puede ejecutar un MEP por homebanking. La pregunta no es si podés hacerlo solo, sino si lo hacés en el momento correcto y dentro de una estrategia coherente.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }} className="porque-grid">
          {cards.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              style={{
                background: '#fff',
                border: '1px solid var(--logos-border)',
                borderTop: '3px solid var(--logos-gold)',
                borderRadius: 4,
                padding: '22px 18px',
                boxShadow: '0 1px 6px rgba(0,0,0,0.04)',
              }}
            >
              <div style={{
                width: 40, height: 40,
                background: 'var(--logos-bg-section)',
                borderRadius: 4,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 14,
              }}>
                <Icon size={20} color="var(--logos-navy)" />
              </div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--logos-text-primary)', margin: '0 0 10px' }}>{title}</h3>
              <p style={{ fontSize: 13, color: 'var(--logos-text-secondary)', lineHeight: 1.65, margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 32, textAlign: 'center' }}>
          <p style={{ fontSize: 13, color: 'var(--logos-text-muted)' }}>
            Facundo Jallia — Agente Productor Bursátil N°1271 — CNV Argentina
          </p>
          <p style={{ fontSize: 13, color: 'var(--logos-text-muted)', marginTop: 4 }}>
            Atención directa en horario de mercado. Sin intermediarios, sin call centers.
          </p>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .porque-grid { grid-template-columns: 1fr 1fr !important; }
          }
          @media (max-width: 540px) {
            .porque-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  );
}
