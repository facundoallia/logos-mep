import { NextResponse } from 'next/server';

export const revalidate = 300; // 5 minutes

interface DolarItem {
  nombre: string;
  compra: number | null;
  venta: number | null;
}

interface DolarResult {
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

export async function GET() {
  try {
    const res = await fetch('https://dolarapi.com/v1/dolares', {
      next: { revalidate: 300 },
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
      blue_referencia: blue?.venta ?? null,
      oficial_compra: oficial?.compra ?? null,
      oficial_venta: oficialVenta,
      brecha_mep: brecha,
      updated_at: new Date().toISOString(),
    };

    return NextResponse.json(result, {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=60',
      },
    });
  } catch {
    return NextResponse.json(
      { error: 'Cotización no disponible momentáneamente' },
      { status: 503 }
    );
  }
}
