import { Info } from 'lucide-react';

export function BandaRegulatorio() {
  return (
    <div
      style={{
        background: 'var(--logos-blue-info-bg)',
        borderLeft: '4px solid var(--logos-blue-info)',
        padding: '16px 24px',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <Info size={18} color="var(--logos-blue-info)" style={{ flexShrink: 0, marginTop: 2 }} />
        <div style={{ fontSize: 14, color: 'var(--logos-text-primary)', lineHeight: 1.6 }}>
          <strong style={{ color: 'var(--logos-blue-info)' }}>Estado regulatorio actual (abril 2026):</strong>{' '}
          MEP sin parking para personas físicas. Restricción cruzada Comm A 8336 vigente: si compraste dólar
          oficial, esperá 90 días antes de operar MEP.{' '}
          <a
            href="#restricciones"
            style={{ color: 'var(--logos-blue-info)', fontWeight: 600, textDecoration: 'none' }}
          >
            ¿Qué significa esto? →
          </a>
        </div>
      </div>
    </div>
  );
}
