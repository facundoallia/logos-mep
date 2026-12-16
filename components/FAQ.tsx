'use client';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: '¿El dólar MEP es legal?',
    a: 'Sí. Es una operatoria regulada por la CNV y el BCRA y todas las operaciones quedan registradas en el sistema financiero formal. Para operarlo correctamente tenés que respetar las normas vigentes, como la restricción cruzada.',
  },
  {
    q: '¿Cuánto puedo comprar?',
    a: 'Desde la eliminación del cepo para personas físicas (abril 2025), no hay límite de monto. Podés comprar la cantidad que quieras, siempre que tengas los pesos disponibles.',
  },
  {
    q: '¿Pago impuestos al comprar dólar MEP?',
    a: 'El Impuesto PAIS dejó de regir en diciembre de 2024. Los costos de la operación son la comisión del broker y los derechos de mercado. La situación impositiva depende de cada persona: consultá con tu contador.',
  },
  {
    q: '¿Necesito declarar los dólares obtenidos?',
    a: 'La operación queda registrada en el sistema. Los dólares que obtenés forman parte de tu patrimonio y deberían estar declarados en tu situación fiscal (AFIP). Es una operación en blanco, lo que tiene la ventaja de construir trazabilidad patrimonial.',
  },
  {
    q: '¿Qué es el parking y sigue vigente?',
    a: 'El parking era el tiempo de espera obligatorio entre la compra del bono en pesos y la venta en dólares. Fue eliminado para personas físicas en abril de 2025 mediante la RG CNV 1062/2025. Hoy la operación puede completarse en minutos sin esperas.',
  },
  {
    q: '¿Si compré dólar oficial puedo operar MEP?',
    a: 'Con la Comunicación A 8336 (vigente desde septiembre 2025), si compraste dólares en el mercado oficial, tenés que esperar 90 días corridos antes de poder operar MEP o CCL. La restricción también aplica en sentido inverso.',
  },
  {
    q: '¿Puedo operar MEP si tengo un crédito hipotecario UVA?',
    a: 'Sí, desde abril de 2025 esta restricción fue eliminada. Quienes tienen hipotecas UVA pueden operar MEP y CCL sin limitaciones.',
  },
  {
    q: '¿Puedo operar MEP si cobro un plan social o subsidio de energía?',
    a: 'Sí, la restricción para estos grupos también fue levantada en abril de 2025.',
  },
  {
    q: '¿Qué diferencia hay entre AL30 y GD30 para operar MEP?',
    a: 'Ambos son bonos soberanos con vencimiento 2030: AL30 bajo ley argentina y GD30 bajo ley extranjera (Nueva York). Para operar MEP no es una diferencia práctica relevante. AL30 tiene mayor volumen y liquidez en la mayoría de los días, por lo que suele dar mejor spread.',
  },
  {
    q: '¿Puedo vender dólares con MEP (hacerlo al revés)?',
    a: 'Sí. La operación inversa también funciona: comprás el bono en su versión en dólares (AL30D) y lo vendés en pesos (AL30). Es la forma de "pesificar" dólares a un tipo de cambio competitivo.',
  },
  {
    q: '¿Cuánto cobran de comisión los brokers?',
    a: 'Varían según el broker y el monto operado. Sumá la comisión de la compra, la de la venta y los derechos de mercado. En Logos te contamos las condiciones actuales de cada broker.',
  },
  {
    q: '¿El MEP se puede hacer por Mercado Pago o billeteras virtuales?',
    a: 'Algunas billeteras virtuales y bancos ofrecen una versión simplificada del MEP. La operatoria es más sencilla, pero los spreads suelen ser peores que operando directamente con un broker, sobre todo en montos grandes.',
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ border: '1px solid var(--logos-border)', borderRadius: 4, overflow: 'hidden' }}>
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        style={{
          width: '100%', textAlign: 'left', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          gap: 12, padding: '16px 20px', background: open ? 'var(--logos-bg-section)' : '#fff',
          border: 'none', cursor: 'pointer', transition: 'background 0.15s',
        }}
      >
        <span style={{ fontSize: 15, fontWeight: 600, color: 'var(--logos-text-primary)', lineHeight: 1.4 }}>{q}</span>
        <ChevronDown
          size={18}
          color="var(--logos-text-muted)"
          style={{ flexShrink: 0, transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}
        />
      </button>
      {open && (
        <div style={{ padding: '0 20px 18px', background: '#fff' }}>
          <p style={{ fontSize: 14, color: 'var(--logos-text-secondary)', lineHeight: 1.7, margin: 0 }}>{a}</p>
        </div>
      )}
    </div>
  );
}

export function FAQ() {
  return (
    <section style={{ background: 'var(--logos-bg-section)', padding: '80px 0' }}>
      <div style={{ maxWidth: 820, margin: '0 auto', padding: '0 24px' }}>
        <h2 style={{ fontSize: 36, fontWeight: 700, color: 'var(--logos-text-primary)', margin: '0 0 8px', letterSpacing: '-0.02em' }}>
          Preguntas frecuentes sobre el dólar MEP
        </h2>
        <p style={{ fontSize: 16, color: 'var(--logos-text-secondary)', margin: '0 0 36px' }}>
          Todo lo que necesitás saber antes de operar.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {faqs.map(({ q, a }) => (
            <FAQItem key={q} q={q} a={a} />
          ))}
        </div>
      </div>

      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map(({ q, a }) => ({
              '@type': 'Question',
              name: q,
              acceptedAnswer: { '@type': 'Answer', text: a },
            })),
          }),
        }}
      />
    </section>
  );
}
