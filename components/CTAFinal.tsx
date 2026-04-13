import { MessageCircle, Mail } from 'lucide-react';

const WA_URL =
  'https://wa.me/5493517414245?text=' +
  encodeURIComponent('Hola! Quiero dolarizarme con MEP y necesito asesoramiento de Logos Servicios Financieros.');

export function CTAFinal() {
  return (
    <section style={{
      background: 'linear-gradient(135deg, var(--logos-navy) 0%, var(--logos-navy-mid) 100%)',
      padding: '80px 0',
      textAlign: 'center',
    }}>
      <div style={{ maxWidth: 680, margin: '0 auto', padding: '0 24px' }}>
        <div style={{
          display: 'inline-block',
          border: '1px solid rgba(201,168,76,0.4)',
          color: 'var(--logos-gold)',
          fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase',
          padding: '4px 14px', borderRadius: 2, marginBottom: 24,
        }}>
          Logos Servicios Financieros
        </div>

        <h2 style={{ fontSize: 40, fontWeight: 800, color: '#fff', margin: '0 0 16px', letterSpacing: '-0.02em', lineHeight: 1.15 }}>
          ¿Querés dolarizarte con asesoramiento?
        </h2>
        <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.72)', lineHeight: 1.65, margin: '0 0 40px' }}>
          El MEP es la opción más eficiente para comprar dólares legalmente en Argentina. La clave está en el timing, el bono elegido y cómo encaja en el resto de tu cartera.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap', marginBottom: 36 }}>
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              background: '#25D366', color: '#fff',
              padding: '16px 32px', borderRadius: 2,
              fontWeight: 700, fontSize: 16, textDecoration: 'none',
            }}
          >
            <MessageCircle size={20} />
            Consultar por WhatsApp
          </a>
          <a
            href="mailto:facundo@logos-serviciosfinancieros.com.ar"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              background: 'transparent', color: '#fff',
              padding: '16px 32px', borderRadius: 2,
              fontWeight: 600, fontSize: 16, textDecoration: 'none',
              border: '1px solid rgba(255,255,255,0.4)',
            }}
          >
            <Mail size={20} />
            Enviar consulta
          </a>
        </div>

        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', lineHeight: 1.65, maxWidth: 560, margin: '0 auto' }}>
          Logos Servicios Financieros — Agente Productor Bursátil N°1271 — CNV Argentina.
          Este contenido es informativo y no constituye asesoramiento financiero individualizado.
          Las normas cambiarias en Argentina pueden cambiar. Consultá el estado regulatorio actualizado con tu asesor antes de operar.
        </p>
      </div>
    </section>
  );
}
