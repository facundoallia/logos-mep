'use client';

const ALYCS = [
  {
    name: 'Balanz',
    logo: '/balanz.png',
    url: 'https://logos-serviciosfinancieros.com.ar/servicios/asesoramiento-en-balanz',
    cta: 'Asesoramiento en Balanz',
    logoHeight: '86px',
  },
  {
    name: 'Bull Market',
    logo: '/bull-market.png',
    url: 'https://logos-serviciosfinancieros.com.ar/servicios/asesoramiento-en-bull-market',
    cta: 'Asesoramiento en Bull Market',
    logoHeight: '86px',
  },
  {
    name: 'Invertir Online',
    logo: '/invertir-online.png',
    url: 'https://logos-serviciosfinancieros.com.ar/servicios/vinculacion-de-clientes-invertir-online',
    cta: 'Asesoramiento en Invertir Online',
    logoHeight: '86px',
  },
  {
    name: 'Inviu',
    logo: '/inviu.png',
    url: 'https://logos-serviciosfinancieros.com.ar/servicios/asesoramiento-en-inviu',
    cta: 'Asesoramiento en Inviu',
    logoHeight: '86px',
  },
];

export function BrokersALYC() {
  return (
    <section style={{ padding: '56px 24px 48px', background: 'var(--logos-bg)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {/* Header row */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16 }}>
            <div>
              <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.3em', textTransform: 'uppercase' as const, color: '#1E4B78', marginBottom: 4, margin: '0 0 4px' }}>
                Plataformas de operación
              </p>
              <h2 style={{ fontSize: 24, fontWeight: 700, color: '#0D1B2A', margin: 0 }}>
                Operamos con las mejores ALYCs del país
              </h2>
            </div>
            <p style={{ fontSize: 14, color: '#4A6880', maxWidth: 300, textAlign: 'right' as const, margin: 0 }}>
              Abrí tu cuenta con cualquiera de nuestras ALYCs asociadas y empezá a operar.
            </p>
          </div>
        </div>

        {/* 4-column grid */}
        <div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}
          className="alyc-grid"
        >
          {ALYCS.map((alyc) => (
            <a
              key={alyc.name}
              href={alyc.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '32px 16px',
                border: '1px solid #DDE6EF',
                backgroundColor: '#FFFFFF',
                textDecoration: 'none',
                transition: 'border-color 0.2s, box-shadow 0.2s, transform 0.2s',
                textAlign: 'center' as const,
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = '#1E4B78';
                el.style.boxShadow = '0 4px 20px rgba(30,75,120,0.14)';
                el.style.transform = 'translateY(-3px)';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = '#DDE6EF';
                el.style.boxShadow = 'none';
                el.style.transform = 'translateY(0)';
              }}
            >
              <div style={{ height: 90, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img
                  src={alyc.logo}
                  alt={alyc.name}
                  style={{ height: alyc.logoHeight, maxWidth: 200, objectFit: 'contain', opacity: 0.9 }}
                />
              </div>
              <span style={{ fontSize: 14, fontWeight: 600, marginTop: 16, letterSpacing: '0.04em', lineHeight: 1.3, color: '#1E4B78' }}>
                {alyc.cta}
              </span>
            </a>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .alyc-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 10px !important; }
        }
      `}</style>
    </section>
  );
}
