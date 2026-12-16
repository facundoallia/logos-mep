import { Info } from 'lucide-react';

export function BandaRegulatorio() {
  return (
    <div
      style={{
        background: '#F4F8FC',
        border: '1px solid #DDE6EF',
        borderRadius: 8,
        padding: '14px 18px',
        maxWidth: 900,
        margin: '0 auto',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <Info size={18} color="#1F4E79" style={{ flexShrink: 0, marginTop: 2 }} />
        <div style={{ fontSize: 14, color: 'var(--logos-text-primary)', lineHeight: 1.6 }}>
          <strong style={{ color: '#1F4E79' }}>Normativa cambiaria:</strong>{' '}
          las normas cambian con frecuencia. Consultanos las condiciones vigentes antes de operar.
        </div>
      </div>
    </div>
  );
}
