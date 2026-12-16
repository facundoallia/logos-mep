import { NextResponse } from 'next/server';

export const revalidate = 120;

interface Px { symbol: string; c: number | null }

// Dólar MEP y CCL implícitos en AL30 y GD30: precio en pesos / precio en dólares (D = MEP, C = cable).
export async function GET() {
  try {
    const res = await fetch('https://data912.com/live/arg_bonds', { next: { revalidate: 120 } });
    if (!res.ok) throw new Error();
    const data: Px[] = await res.json();
    const px = new Map(data.map((d) => [d.symbol, d.c]));
    const imp = (t: string, suf: 'D' | 'C') => {
      const ars = px.get(t), usd = px.get(t + suf);
      return ars && usd ? Math.round((ars / usd) * 10) / 10 : null;
    };
    return NextResponse.json(
      {
        AL30: { mep: imp('AL30', 'D'), ccl: imp('AL30', 'C') },
        GD30: { mep: imp('GD30', 'D'), ccl: imp('GD30', 'C') },
      },
      { headers: { 'Cache-Control': 'public, s-maxage=120, stale-while-revalidate=300' } },
    );
  } catch {
    return NextResponse.json({ error: 'no disponible' }, { status: 503 });
  }
}
