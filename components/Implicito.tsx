'use client';
import { useEffect, useState } from 'react';

interface Imp { AL30: { mep: number | null; ccl: number | null }; GD30: { mep: number | null; ccl: number | null } }

const f = (n: number) => `$${n.toLocaleString('es-AR', { maximumFractionDigits: 0 })}`;

// Dólar MEP implícito hoy en el bono (precio en pesos dividido precio en dólares)
export function Implicito({ bono }: { bono: 'AL30' | 'GD30' }) {
  const [d, setD] = useState<Imp | null>(null);
  useEffect(() => {
    fetch('/api/implicito').then((r) => r.json()).then((j) => { if (j.AL30) setD(j); }).catch(() => {});
  }, []);
  const v = d?.[bono];
  if (!v?.mep) return null;
  return (
    <div style={{ marginTop: 18, paddingTop: 14, borderTop: '1px solid var(--logos-border)', fontSize: 13, color: 'var(--logos-text-secondary)' }}>
      MEP implícito hoy: <strong style={{ color: 'var(--logos-text-primary)' }}>{f(v.mep)}</strong>
      {v.ccl ? <> · CCL implícito: <strong style={{ color: 'var(--logos-text-primary)' }}>{f(v.ccl)}</strong></> : null}
    </div>
  );
}
