import { CotizacionWidget } from './CotizacionWidget';

export function MepPage() {
  return (
    <main style={{ background: '#FFFFFF' }}>
      <section
        style={{
          position: 'relative',
          backgroundImage: "url('/dolar_mep.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          padding: '56px 16px',
        }}
      >
        <div aria-hidden style={{ position: 'absolute', inset: 0, background: 'rgba(31, 78, 121, 0.82)' }} />
        <div style={{ position: 'relative', maxWidth: 800, margin: '0 auto' }}>
          <CotizacionWidget />
        </div>
      </section>
    </main>
  );
}
