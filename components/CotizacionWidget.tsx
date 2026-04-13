'use client';
import { useEffect, useState, useCallback } from 'react';
import { RefreshCw, TrendingUp } from 'lucide-react';

interface DolarData {
  mep_compra: number | null;
  mep_venta: number | null;
  ccl_compra: number | null;
  ccl_venta: number | null;
  blue_referencia: number | null;
  oficial_compra: number | null;
  oficial_venta: number | null;
  brecha_mep: number | null;
  updated_at: string;
}

function fmt(n: number | null) {
  if (n === null) return '—';
  return n.toLocaleString('es-AR', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

function fmtTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });
}

export function CotizacionWidget() {
  const [data, setData] = useState<DolarData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetch_ = useCallback(async () => {
    try {
      setError(false);
      const res = await fetch('/api/dolar');
      if (!res.ok) throw new Error();
      const json: DolarData = await res.json();
      setData(json);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetch_();
    const id = setInterval(fetch_, 5 * 60 * 1000);
    return () => clearInterval(id);
  }, [fetch_]);

  const rates: { label: string; sublabel: string; compra: number | null; venta: number | null; highlight: boolean }[] = [
    {
      label: 'Dólar MEP',
      sublabel: 'Bolsa · Mercado local',
      compra: data?.mep_compra ?? null,
      venta: data?.mep_venta ?? null,
      highlight: true,
    },
    {
      label: 'Dólar CCL',
      sublabel: 'Cable · Cuenta exterior',
      compra: data?.ccl_compra ?? null,
      venta: data?.ccl_venta ?? null,
      highlight: false,
    },
    {
      label: 'Dólar Blue',
      sublabel: 'Referencia informal',
      compra: null,
      venta: data?.blue_referencia ?? null,
      highlight: false,
    },
    {
      label: 'Dólar Oficial',
      sublabel: 'Tipo de cambio BCRA',
      compra: data?.oficial_compra ?? null,
      venta: data?.oficial_venta ?? null,
      highlight: false,
    },
  ];

  return (
    <div
      style={{
        background: 'var(--logos-navy-mid)',
        border: '1px solid rgba(201,168,76,0.4)',
        borderRadius: 4,
        padding: 20,
        minWidth: 300,
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <TrendingUp size={16} color="var(--logos-gold)" />
          <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--logos-gold)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Cotizaciones en tiempo real
          </span>
        </div>
        <button
          onClick={fetch_}
          aria-label="Actualizar cotizaciones"
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.5)', padding: 4 }}
        >
          <RefreshCw size={14} />
        </button>
      </div>

      {loading && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              style={{
                height: 52,
                background: 'rgba(255,255,255,0.08)',
                borderRadius: 4,
                animation: 'pulse 1.5s ease-in-out infinite',
              }}
            />
          ))}
        </div>
      )}

      {error && !loading && (
        <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, textAlign: 'center', padding: '16px 0' }}>
          Cotización no disponible momentáneamente
        </div>
      )}

      {!loading && !error && data && (
        <>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {rates.map((r) => (
              <div
                key={r.label}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr auto auto',
                  alignItems: 'center',
                  gap: 12,
                  padding: '10px 12px',
                  background: r.highlight ? 'rgba(201,168,76,0.12)' : 'rgba(255,255,255,0.05)',
                  border: r.highlight ? '1px solid rgba(201,168,76,0.3)' : '1px solid rgba(255,255,255,0.05)',
                  borderRadius: 4,
                }}
              >
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: r.highlight ? 'var(--logos-gold)' : '#fff' }}>
                    {r.label}
                  </div>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.45)', marginTop: 1 }}>
                    {r.sublabel}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  {r.compra !== undefined && r.compra !== null && (
                    <>
                      <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>Compra</div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: '#fff', fontVariantNumeric: 'tabular-nums' }}>
                        ${fmt(r.compra)}
                      </div>
                    </>
                  )}
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>
                    {r.compra !== undefined && r.compra !== null ? 'Venta' : 'Ref.'}
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#fff', fontVariantNumeric: 'tabular-nums' }}>
                    ${fmt(r.venta)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {data.brecha_mep !== null && (
            <div style={{ marginTop: 12, padding: '8px 12px', background: 'rgba(255,255,255,0.05)', borderRadius: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>Brecha MEP / Oficial</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: data.brecha_mep < 5 ? '#4ade80' : 'var(--logos-gold)' }}>
                {data.brecha_mep.toFixed(1)}%
              </span>
            </div>
          )}

          <div style={{ marginTop: 10, fontSize: 10, color: 'rgba(255,255,255,0.35)', textAlign: 'center' }}>
            Última actualización: {fmtTime(data.updated_at)} · Cotización orientativa
          </div>
        </>
      )}
    </div>
  );
}
