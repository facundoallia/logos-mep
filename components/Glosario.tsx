const terminos = [
  { term: 'Dólar MEP / Dólar bolsa', def: 'Tipo de cambio implícito resultante de comprar un bono en pesos y venderlo en dólares dentro del mercado local argentino.' },
  { term: 'Dólar CCL / Dólar cable', def: 'Variante del MEP donde los dólares se acreditan en una cuenta en el exterior.' },
  { term: 'AL30', def: 'Bono soberano argentino bajo ley local, vencimiento 2030. El instrumento más utilizado para operar MEP.' },
  { term: 'AL30D', def: 'La versión en dólares del AL30. Se vende para completar la operación de MEP.' },
  { term: 'GD30 / GD30D', def: 'Bono soberano bajo ley extranjera, vencimiento 2030. Segunda alternativa para MEP por su liquidez.' },
  { term: 'Parking', def: 'Período de espera obligatorio entre la compra del bono en pesos y su venta en dólares. Eliminado para personas físicas en abril de 2025.' },
  { term: 'Cuenta comitente', def: 'Cuenta de inversiones en un broker autorizado por la CNV. Necesaria para operar bonos, acciones y por ende el MEP.' },
  { term: 'Restricción cruzada', def: 'Normativa que impide operar simultáneamente en el mercado oficial y en los dólares financieros. Reinstaurada por la Comm A 8336 del BCRA en septiembre de 2025: 90 días de espera.' },
  { term: 'Rulo / puré', def: 'Maniobra de arbitraje: comprar dólares baratos en el mercado oficial y venderlos en MEP o CCL cuando hay brecha de precios. La Comm A 8336 la elimina.' },
  { term: 'Brecha cambiaria', def: 'Diferencia porcentual entre el dólar oficial y los dólares financieros (MEP, CCL, blue). La brecha de hoy está en el cuadro de cotizaciones de la parte superior de la página.' },
  { term: 'Contado Inmediato (CI)', def: 'Modalidad de liquidación de bonos en el mercado argentino que permite comprar y recibir el bono en el mismo día.' },
  { term: 'CNV', def: 'Comisión Nacional de Valores. Regula el mercado de capitales argentino y establece las normas para operar bonos, acciones y el MEP.' },
  { term: 'BCRA', def: 'Banco Central de la República Argentina. Emite las comunicaciones que regulan el mercado cambiario, incluyendo las restricciones sobre el MEP.' },
];

export function Glosario() {
  const mid = Math.ceil(terminos.length / 2);
  const cols = [terminos.slice(0, mid), terminos.slice(mid)];

  return (
    <section style={{ background: 'var(--logos-bg)', padding: '80px 0' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
        <h2 style={{ fontSize: 36, fontWeight: 700, color: 'var(--logos-text-primary)', margin: '0 0 8px', letterSpacing: '-0.02em' }}>
          Glosario: términos del mercado cambiario
        </h2>
        <p style={{ fontSize: 16, color: 'var(--logos-text-secondary)', margin: '0 0 36px' }}>
          Terminología clave para operar con seguridad.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }} className="glosario-grid">
          {cols.map((col, ci) => (
            <div key={ci} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {col.map(({ term, def }) => (
                <div key={term} style={{ borderBottom: '1px solid var(--logos-border)', paddingBottom: 14 }}>
                  <dt style={{ fontSize: 14, fontWeight: 700, color: 'var(--logos-text-primary)', marginBottom: 4 }}>{term}</dt>
                  <dd style={{ fontSize: 13, color: 'var(--logos-text-secondary)', lineHeight: 1.65, margin: 0 }}>{def}</dd>
                </div>
              ))}
            </div>
          ))}
        </div>
        <style>{`
          @media (max-width: 640px) {
            .glosario-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  );
}
