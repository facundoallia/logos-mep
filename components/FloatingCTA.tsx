'use client';
import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';

const WA_URL =
  'https://wa.me/5493517414245?text=' +
  encodeURIComponent('Hola! Quiero dolarizarme con MEP y necesito asesoramiento de Logos Servicios Financieros.');

export function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={WA_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp"
      style={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        background: '#25D366',
        color: '#fff',
        padding: '12px 20px',
        borderRadius: 4,
        fontSize: 14,
        fontWeight: 600,
        textDecoration: 'none',
        boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? 'auto' : 'none',
        transition: 'opacity 0.2s',
      }}
    >
      <MessageCircle size={18} />
      <span className="hidden sm:inline">Consultar por WhatsApp</span>
    </a>
  );
}
