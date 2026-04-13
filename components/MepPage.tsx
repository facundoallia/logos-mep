import { Hero } from './Hero';
import { BandaRegulatorio } from './BandaRegulatorio';
import { QueesMEP } from './QueesMEP';
import { PasoPaso } from './PasoPaso';
import { BonosMEP } from './BonosMEP';
import { Comparativa } from './Comparativa';
import { Restricciones } from './Restricciones';
import { CuandoComprar } from './CuandoComprar';
import { PorQueLogos } from './PorQueLogos';
import { FAQ } from './FAQ';
import { Glosario } from './Glosario';
import { EstrategiaCartera } from './EstrategiaCartera';
import { CTAFinal } from './CTAFinal';
import { ScrollProgress } from './ScrollProgress';
import { FloatingCTA } from './FloatingCTA';

export function MepPage() {
  return (
    <>
      <ScrollProgress />
      <FloatingCTA />

      {/* Breadcrumb */}
      <nav
        aria-label="breadcrumb"
        style={{
          background: 'var(--logos-bg-section)',
          borderBottom: '1px solid var(--logos-border)',
          padding: '10px 24px',
          fontSize: 13,
          color: 'var(--logos-text-muted)',
        }}
      >
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', gap: 6, alignItems: 'center' }}>
          <a href="https://logos-serviciosfinancieros.com.ar" style={{ color: 'var(--logos-text-muted)', textDecoration: 'none' }}>Inicio</a>
          <span>›</span>
          <a href="https://logos-serviciosfinancieros.com.ar/productos" style={{ color: 'var(--logos-text-muted)', textDecoration: 'none' }}>Productos</a>
          <span>›</span>
          <span style={{ color: 'var(--logos-text-primary)', fontWeight: 500 }}>Dólar MEP</span>
        </div>
      </nav>

      <main>
        <Hero />
        <BandaRegulatorio />
        <QueesMEP />
        <PasoPaso />
        <BonosMEP />
        <Comparativa />
        <Restricciones />
        <CuandoComprar />
        <PorQueLogos />
        <FAQ />
        <Glosario />
        <EstrategiaCartera />
        <CTAFinal />
      </main>
    </>
  );
}
