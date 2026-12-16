'use client';
import { useEffect, useState, useCallback } from 'react';
import { TrendingUp } from 'lucide-react';

interface DolarData {
  mep_compra: number | null;
  mep_venta: number | null;
  ccl_compra: number | null;
  ccl_venta: number | null;
  blue_compra: number | null;
  blue_venta: number | null;
  cripto_compra: number | null;
  cripto_venta: number | null;
  mayorista_compra: number | null;
  mayorista_venta: number | null;
  oficial_compra: number | null;
  oficial_venta: number | null;
  brecha_mep: number | null;
  quote_updated_at?: string | null;
  updated_at: string;
}

function fmt(n: number | null) {
  if (n === null) return 's/d';
  return n.toLocaleString('es-AR', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

function fmtFecha(iso: string) {
  return new Date(iso).toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', timeZone: 'America/Argentina/Buenos_Aires' });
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
    const id = setInterval(fetch_, 60 * 60 * 1000);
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
      label: 'Dólar Cripto',
      sublabel: 'Exchanges cripto',
      compra: data?.cripto_compra ?? null,
      venta: data?.cripto_venta ?? null,
      highlight: false,
    },
    {
      label: 'Dólar Blue',
      sublabel: 'Mercado informal',
      compra: data?.blue_compra ?? null,
      venta: data?.blue_venta ?? null,
      highlight: false,
    },
    {
      label: 'Dólar Oficial',
      sublabel: 'Banco Nación · minorista',
      compra: data?.oficial_compra ?? null,
      venta: data?.oficial_venta ?? null,
      highlight: false,
    },
    {
      label: 'Dólar Mayorista',
      sublabel: 'Entre bancos y empresas',
      compra: data?.mayorista_compra ?? null,
      venta: data?.mayorista_venta ?? null,
      highlight: false,
    },
  ];

  return (
    <>
    <div
      style={{
        background: 'var(--logos-navy-mid)',
        border: '1px solid rgba(201,169,110,0.4)',
        borderRadius: 4,
        padding: 20,
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <TrendingUp size={16} color="var(--logos-gold)" />
          <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--logos-gold)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Cotizaciones del día
          </span>
        </div>
      </div>

      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {[...Array(6)].map((_, i) => (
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {rates.map((r) => (
              <div
                key={r.label}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr auto auto',
                  alignItems: 'center',
                  gap: 12,
                  padding: '10px 12px',
                  background: r.highlight ? 'rgba(201,169,110,0.12)' : 'rgba(255,255,255,0.05)',
                  border: r.highlight ? '1px solid rgba(201,169,110,0.3)' : '1px solid rgba(255,255,255,0.05)',
                  borderRadius: 4,
                }}
              >
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: r.highlight ? 'var(--logos-gold)' : '#fff' }}>
                    {r.label}
                  </div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)', marginTop: 1 }}>
                    {r.sublabel}
                  </div>
                </div>
                {([['Compra', r.compra], ['Venta', r.venta]] as const).map(([titulo, precio]) => (
                  <div key={titulo} style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase' }}>{titulo}</div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: '#fff', fontVariantNumeric: 'tabular-nums' }}>
                      ${fmt(precio)}
                    </div>
                  </div>
                ))}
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

        </>
      )}
    </div>
    {data && (
      <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', textAlign: 'center', margin: '12px 0 0' }}>
        Cotización del {fmtFecha(data.quote_updated_at ?? data.updated_at)}, orientativa. Confirmá el precio con tu asesor antes de operar. Fuente: DolarApi.
      </p>
    )}
    </>
  );
}
