export function Comparativa() {
  const rows = [
    { feature: 'Legalidad', mep: { label: 'Legal y regulado', tag: 'legal' }, ccl: { label: 'Legal y regulado', tag: 'legal' }, blue: { label: 'Informal (ilegal)', tag: 'ilegal' } },
    { feature: 'Destino dólares', mep: 'Cuenta local (Argentina)', ccl: 'Cuenta en el exterior', blue: 'Cash sin registro' },
    { feature: 'Límite de monto', mep: 'Sin límite', ccl: 'Sin límite', blue: 'Sin límite formal' },
    { feature: 'Impuesto PAIS', mep: 'No aplica', ccl: 'No aplica', blue: 'No aplica' },
    { feature: 'Requiere broker/banco', mep: 'Sí', ccl: 'Sí', blue: 'No' },
    { feature: 'Comprobante', mep: 'Sí — registrado', ccl: 'Sí — registrado', blue: 'No' },
  ];

  const Tag = ({ type }: { type: string }) => (
    <span style={{
      display: 'inline-block', fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 2,
      background: type === 'legal' ? 'var(--logos-green-bg)' : '#FEE2E2',
      color: type === 'legal' ? 'var(--logos-green-text)' : '#991B1B',
    }}>
      {type === 'legal' ? 'Legal' : 'Informal'}
    </span>
  );

  const Cell = ({ val }: { val: string | { label: string; tag: string } }) => {
    if (typeof val === 'object') return (
      <td style={{ padding: '14px 16px', borderBottom: '1px solid var(--logos-border)' }}>
        <div style={{ marginBottom: 4 }}><Tag type={val.tag} /></div>
        <div style={{ fontSize: 13, color: 'var(--logos-text-secondary)' }}>{val.label}</div>
      </td>
    );
    return <td style={{ padding: '14px 16px', fontSize: 14, color: 'var(--logos-text-secondary)', borderBottom: '1px solid var(--logos-border)' }}>{val}</td>;
  };

  const whenCards = [
    {
      title: 'Cuándo conviene MEP',
      border: 'var(--logos-gold)',
      items: [
        'Querés ahorrar en dólares dentro de Argentina',
        'Necesitás billetes para gastos locales o viajes',
        'No tenés cuenta en el exterior',
        'Querés la opción más sencilla, con comprobantes',
      ],
    },
    {
      title: 'Cuándo conviene CCL',
      border: 'var(--logos-blue-info)',
      items: [
        'Necesitás el dinero en una cuenta bancaria fuera de Argentina',
        'Querés invertir en activos del exterior desde cuenta offshore',
        'Hacés remesas o tenés compromisos de pago en el exterior',
      ],
    },
  ];

  return (
    <section style={{ background: 'var(--logos-bg-section)', padding: '80px 0' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <h2 style={{ fontSize: 36, fontWeight: 700, color: 'var(--logos-text-primary)', margin: '0 0 8px', letterSpacing: '-0.02em' }}>
          ¿Qué diferencia hay entre MEP, CCL y Blue?
        </h2>
        <p style={{ fontSize: 16, color: 'var(--logos-text-secondary)', margin: '0 0 36px' }}>
          Tres formas distintas de comprar dólares con características, usos y riesgos muy diferentes.
        </p>

        {/* Table */}
        <div style={{ overflowX: 'auto', marginBottom: 36 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 560, background: '#fff', borderRadius: 4, overflow: 'hidden', boxShadow: '0 1px 6px rgba(0,0,0,0.06)' }}>
            <thead>
              <tr style={{ background: 'var(--logos-navy)' }}>
                <th style={{ padding: '14px 16px', textAlign: 'left', color: 'rgba(255,255,255,0.7)', fontSize: 13, fontWeight: 600, width: '24%' }}>Característica</th>
                <th style={{ padding: '14px 16px', textAlign: 'left', color: 'var(--logos-gold)', fontSize: 13, fontWeight: 700, width: '25%' }}>Dólar MEP</th>
                <th style={{ padding: '14px 16px', textAlign: 'left', color: '#fff', fontSize: 13, fontWeight: 600, width: '25%' }}>Dólar CCL</th>
                <th style={{ padding: '14px 16px', textAlign: 'left', color: 'rgba(255,255,255,0.7)', fontSize: 13, fontWeight: 600, width: '25%' }}>Dólar Blue</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={row.feature} style={{ background: i % 2 === 0 ? '#fff' : 'var(--logos-bg-section)' }}>
                  <td style={{ padding: '14px 16px', fontSize: 13, fontWeight: 600, color: 'var(--logos-text-primary)', borderBottom: '1px solid var(--logos-border)' }}>{row.feature}</td>
                  <Cell val={row.mep} />
                  <Cell val={row.ccl} />
                  <Cell val={row.blue} />
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* When cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }} className="when-cards">
          {whenCards.map((card) => (
            <div key={card.title} style={{
              background: '#fff',
              border: '1px solid var(--logos-border)',
              borderTop: `3px solid ${card.border}`,
              borderRadius: 4,
              padding: '20px 22px',
            }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--logos-text-primary)', margin: '0 0 14px' }}>{card.title}</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {card.items.map((item) => (
                  <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 14, color: 'var(--logos-text-secondary)', lineHeight: 1.5 }}>
                    <span style={{ color: card.border, fontSize: 16, lineHeight: 1, marginTop: 1, flexShrink: 0 }}>•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <style>{`
          @media (max-width: 640px) {
            .when-cards { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  );
}
