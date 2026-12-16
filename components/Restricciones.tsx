import { CheckCircle2, Info, AlertTriangle } from 'lucide-react';

const hitos = [
  {
    fecha: 'Antes de abril 2025',
    titulo: 'Cepo y múltiples restricciones',
    desc: 'Parking obligatorio, restricción cruzada con el oficial y exclusiones por hipoteca UVA, planes sociales y subsidios.',
    type: 'past' as const,
    icon: AlertTriangle,
  },
  {
    fecha: 'Abril 2025',
    titulo: 'Eliminación del cepo para personas físicas',
    desc: 'CNV RG 1062/2025: se elimina el parking, la restricción cruzada y las exclusiones por hipoteca UVA, planes sociales y subsidios energéticos.',
    type: 'positive' as const,
    icon: CheckCircle2,
  },
  {
    fecha: 'Septiembre 2025',
    titulo: 'Comm A 8336: Restricción cruzada reinstaurada',
    desc: '90 días de espera entre compra de dólar oficial y operación de MEP/CCL (y viceversa). Apunta a evitar el "rulo" de arbitraje entre mercados.',
    type: 'amber' as const,
    icon: Info,
  },
];

const typeStyles = {
  past: { circle: '#9CA3AF', text: '#6B7280', bg: '#F9FAFB' },
  positive: { circle: '#16A34A', text: '#15803D', bg: '#F0FDF4' },
  amber: { circle: '#C9A96E', text: '#92400E', bg: '#FFFBEB' },
};

export function Restricciones() {
  return (
    <section id="restricciones" style={{ background: 'var(--logos-bg)', padding: '80px 0' }}>
      <div style={{ maxWidth: 860, margin: '0 auto', padding: '0 24px' }}>
        <h2 style={{ fontSize: 36, fontWeight: 700, color: 'var(--logos-text-primary)', margin: '0 0 8px', letterSpacing: '-0.02em' }}>
          Restricciones vigentes
        </h2>
        <p style={{ fontSize: 16, color: 'var(--logos-text-secondary)', margin: '0 0 48px' }}>
          Las normas cambiarias en Argentina cambian con frecuencia. Resumimos las que rigen para personas humanas
          según las comunicaciones del BCRA y la CNV; confirmá siempre la vigencia con tu broker antes de operar.
        </p>

        {/* Timeline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0, position: 'relative' }}>
          <div style={{
            position: 'absolute', left: 19, top: 24, bottom: 24,
            width: 2, background: 'var(--logos-border)',
          }} />
          {hitos.map((h) => {
            const styles = typeStyles[h.type];
            const Icon = h.icon;
            return (
              <div key={h.fecha} style={{ display: 'flex', gap: 24, marginBottom: 24, alignItems: 'flex-start' }}>
                <div style={{
                  flexShrink: 0, width: 40, height: 40, borderRadius: '50%',
                  background: styles.circle, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', zIndex: 1,
                  border: '2px solid white', boxShadow: '0 0 0 2px ' + styles.circle,
                }}>
                  <Icon size={18} color="#fff" />
                </div>
                <div style={{
                  flex: 1,
                  background: styles.bg,
                  border: '1px solid var(--logos-border)',
                  borderRadius: 4,
                  padding: '16px 20px',
                }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: styles.text, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 4 }}>
                    {h.fecha}
                  </div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--logos-text-primary)', margin: '0 0 6px' }}>{h.titulo}</h3>
                  <p style={{ fontSize: 14, color: 'var(--logos-text-secondary)', lineHeight: 1.6, margin: 0 }}>{h.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Comm A 8336 box */}
        <div style={{
          marginTop: 16,
          background: '#FEF3C7',
          borderLeft: '4px solid var(--logos-gold)',
          borderRadius: 4,
          padding: '24px 24px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <AlertTriangle size={20} color="var(--logos-gold)" />
            <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--logos-text-primary)', margin: 0 }}>
              Restricción cruzada vigente: Comm A 8336
            </h3>
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { text: 'Compraste oficial → esperá 90 días corridos antes de operar MEP o CCL', warn: true },
              { text: 'Operaste MEP o CCL → esperá 90 días corridos antes de comprar dólar oficial', warn: true },
              { text: '¿No usás el mercado oficial? → la restricción no te afecta', warn: false },
            ].map(({ text, warn }) => (
              <li key={text} style={{
                display: 'flex', alignItems: 'flex-start', gap: 10,
                fontSize: 14, color: warn ? '#92400E' : 'var(--logos-green-text)',
                fontWeight: warn ? 500 : 600, lineHeight: 1.5,
              }}>
                <span style={{ flexShrink: 0, marginTop: 2, fontSize: 16 }}>{warn ? '⚠' : '✓'}</span>
                {text}
              </li>
            ))}
          </ul>
          <div style={{ fontSize: 13, color: '#7C3410', lineHeight: 1.65, borderTop: '1px solid rgba(201,169,110,0.3)', paddingTop: 14 }}>
            <strong>¿Qué es el "rulo"?</strong> Con el oficial más barato que el MEP, algunos compraban USD al tipo de cambio oficial y los vendían como MEP capturando la diferencia. La Comm A 8336 busca impedir ese arbitraje.
          </div>
        </div>
      </div>
    </section>
  );
}
