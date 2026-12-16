import { NextResponse } from 'next/server';

// Sin esto Next congela la respuesta en el build: el dato queda fijo hasta el próximo deploy.
// La caché la da el CDN con el header s-maxage de más abajo.
export const dynamic = 'force-dynamic';

// Refresca a cada hora en punto, de lunes a viernes de 8 a 20 (Argentina, UTC-3 todo el año).
function segundosHastaProximoRefresco(ahora: Date) {
  const ar = new Date(ahora.getTime() - 3 * 3600 * 1000);
  const prox = new Date(ar);
  prox.setUTCMinutes(60, 0, 0);
  const esHabil = (d: Date) => d.getUTCDay() >= 1 && d.getUTCDay() <= 5;
  if (!esHabil(prox) || prox.getUTCHours() < 8 || prox.getUTCHours() > 20) {
    prox.setUTCHours(8, 0, 0, 0);
    if (prox <= ar) prox.setUTCDate(prox.getUTCDate() + 1);
    while (!esHabil(prox)) prox.setUTCDate(prox.getUTCDate() + 1);
  }
  return Math.ceil((prox.getTime() - ar.getTime()) / 1000);
}

interface DolarItem {
  nombre: string;
  compra: number | null;
  venta: number | null;
  fechaActualizacion?: string;
}

interface DolarResult {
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
  quote_updated_at: string | null; // hora de la última cotización financiera (dolarapi)
  updated_at: string;
}

export async function GET() {
  try {
    const res = await fetch('https://dolarapi.com/v1/dolares', {
      cache: 'no-store',
      headers: { 'User-Agent': 'logos-mep/1.0' },
    });

    if (!res.ok) throw new Error(`dolarapi status ${res.status}`);

    const data: DolarItem[] = await res.json();

    const find = (nombre: string) => data.find(
      (d) => d.nombre.toLowerCase().includes(nombre.toLowerCase())
    );

    const bolsa = find('bolsa') || find('mep');
    const ccl = find('contado con liquidaci') || find('ccl') || find('cable');
    const blue = find('blue');
    const oficial = find('oficial');
    const cripto = find('cripto');
    const mayorista = find('mayorista');

    const mepVenta = bolsa?.venta ?? null;
    const oficialVenta = oficial?.venta ?? null;

    const brecha = mepVenta && oficialVenta
      ? Math.round(((mepVenta - oficialVenta) / oficialVenta) * 1000) / 10
      : null;

    const result: DolarResult = {
      mep_compra: bolsa?.compra ?? null,
      mep_venta: mepVenta,
      ccl_compra: ccl?.compra ?? null,
      ccl_venta: ccl?.venta ?? null,
      blue_compra: blue?.compra ?? null,
      blue_venta: blue?.venta ?? null,
      cripto_compra: cripto?.compra ?? null,
      cripto_venta: cripto?.venta ?? null,
      mayorista_compra: mayorista?.compra ?? null,
      mayorista_venta: mayorista?.venta ?? null,
      oficial_compra: oficial?.compra ?? null,
      oficial_venta: oficialVenta,
      brecha_mep: brecha,
      quote_updated_at: [bolsa?.fechaActualizacion, ccl?.fechaActualizacion].filter(Boolean).sort().pop() ?? null,
      updated_at: new Date().toISOString(),
    };

    return NextResponse.json(result, {
      headers: {
        'Cache-Control': `public, s-maxage=${segundosHastaProximoRefresco(new Date())}, stale-while-revalidate=60`,
      },
    });
  } catch {
    return NextResponse.json(
      { error: 'Cotización no disponible momentáneamente' },
      { status: 503 }
    );
  }
}
