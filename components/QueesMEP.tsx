import { ShieldCheck, Infinity as InfinityIcon, FileText, Clock, TrendingDown, Zap } from 'lucide-react';

const ventajas = [
  { icon: ShieldCheck, title: 'Legal y regulado', desc: 'Opera dentro del sistema financiero formal, con registro en la CNV.' },
  { icon: InfinityIcon, title: 'Sin límite de monto', desc: 'No hay tope de cuántos dólares podés comprar.' },
  { icon: TrendingDown, title: 'Sin Impuesto PAIS', desc: 'Es una compraventa de bonos, no sujeta a impuesto ni percepciones.' },
  { icon: Zap, title: 'Sin parking', desc: 'Desde abril 2025, la operación puede completarse en minutos.' },
  { icon: TrendingDown, title: 'Precio competitivo', desc: 'Cotiza habitualmente cerca del oficial, con brecha mínima.' },
  { icon: FileText, title: 'Con comprobantes', desc: 'Toda la operación queda registrada; facilita justificación patrimonial.' },
];

export function QueesMEP() {
  return (
    <section style={{ background: 'var(--logos-bg)', padding: '80px 0' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <div
          style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: 64, alignItems: 'start' }}
          className="two-col-grid"
        >
          {/* Text */}
          <div>
            <h2 style={{ fontSize: 36, fontWeight: 700, color: 'var(--logos-text-primary)', margin: '0 0 24px', letterSpacing: '-0.02em' }}>
              ¿Qué es el dólar MEP?
            </h2>
            <p style={{ fontSize: 16, color: 'var(--logos-text-secondary)', lineHeight: 1.75, margin: '0 0 16px' }}>
              El dólar MEP (Mercado Electrónico de Pagos) es una de las formas legales más utilizadas para comprar
              dólares en Argentina sin pasar por el mercado oficial de cambios. También se lo conoce como{' '}
              <strong style={{ color: 'var(--logos-text-primary)' }}>"dólar bolsa"</strong> porque la operación se
              realiza en el mercado de capitales.
            </p>
            <p style={{ fontSize: 16, color: 'var(--logos-text-secondary)', lineHeight: 1.75, margin: '0 0 16px' }}>
              El mecanismo es simple: comprás un bono soberano que cotiza en pesos (por ejemplo, el{' '}
              <strong style={{ color: 'var(--logos-text-primary)' }}>AL30</strong>) y luego vendés ese mismo bono en
              su versión en dólares (<strong style={{ color: 'var(--logos-text-primary)' }}>AL30D</strong>). La
              diferencia de cotización entre ambas versiones te da el tipo de cambio implícito: eso es el dólar MEP.
            </p>
            <p style={{ fontSize: 16, color: 'var(--logos-text-secondary)', lineHeight: 1.75, margin: '0 0 24px' }}>
              Los dólares obtenidos quedan en tu cuenta bancaria local en Argentina. Si lo que querés es sacar el
              dinero al exterior, el instrumento adecuado es el CCL (contado con liquidación).
            </p>

            {/* SVG diagram */}
            <div style={{ background: 'var(--logos-bg-section)', borderRadius: 4, padding: '24px 20px' }}>
              <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--logos-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 16px' }}>
                Flujo de la operación
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 0, flexWrap: 'wrap', justifyContent: 'center' }}>
                {[
                  { step: '1', label: 'Pesos en cuenta', sub: 'Cuenta bancaria' },
                  null,
                  { step: '2', label: 'Comprás AL30', sub: 'En pesos (CI)' },
                  null,
                  { step: '3', label: 'Vendés AL30D', sub: 'En dólares (24hs)' },
                  null,
                  { step: '4', label: 'Dólares en cuenta', sub: 'Cuenta local USD' },
                ].map((item, i) =>
                  item === null ? (
                    <div key={i} style={{ fontSize: 18, color: 'var(--logos-gold)', margin: '0 6px', fontWeight: 700 }}>→</div>
                  ) : (
                    <div key={i} style={{ textAlign: 'center', minWidth: 80 }}>
                      <div style={{
                        width: 36, height: 36, borderRadius: '50%',
                        background: 'var(--logos-navy)', color: 'var(--logos-gold)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontWeight: 700, fontSize: 14, margin: '0 auto 8px',
                      }}>
                        {item.step}
                      </div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--logos-text-primary)', lineHeight: 1.3 }}>{item.label}</div>
                      <div style={{ fontSize: 11, color: 'var(--logos-text-muted)', marginTop: 2 }}>{item.sub}</div>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Ventajas grid */}
          <div>
            <h3 style={{ fontSize: 20, fontWeight: 700, color: 'var(--logos-text-primary)', margin: '0 0 20px' }}>
              Ventajas del dólar MEP
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }} className="ventajas-grid">
              {ventajas.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  style={{
                    background: '#fff',
                    border: '1px solid var(--logos-border)',
                    borderTop: '3px solid var(--logos-gold)',
                    borderRadius: 4,
                    padding: '16px 14px',
                    boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
                  }}
                >
                  <Icon size={20} color="var(--logos-navy)" style={{ marginBottom: 10 }} />
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--logos-text-primary)', marginBottom: 6 }}>{title}</div>
                  <div style={{ fontSize: 13, color: 'var(--logos-text-secondary)', lineHeight: 1.55 }}>{desc}</div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 20, padding: '14px 16px', background: '#FFF8E7', border: '1px solid #E9D37A', borderRadius: 4 }}>
              <p style={{ fontSize: 13, color: '#7A5F00', margin: 0, lineHeight: 1.6 }}>
                <strong>Limitación:</strong> Si compraste dólares en el mercado oficial, la Comunicación A 8336 del BCRA establece 90 días de espera antes de poder operar MEP o CCL.{' '}
                <a href="#restricciones" style={{ color: 'var(--logos-blue-info)', fontWeight: 600, textDecoration: 'none' }}>Ver restricciones →</a>
              </p>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .two-col-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .ventajas-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
