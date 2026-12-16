'use client';
import { useEffect } from 'react';

const ALLOWED_ORIGINS = [
  'https://logos-serviciosfinancieros.com.ar',
  'https://www.logos-serviciosfinancieros.com.ar',
];

export function IframeResizer() {
  useEffect(() => {
    const sendHeight = () => {
      requestAnimationFrame(() => {
        // Solo el body: scrollHeight nunca baja del alto actual del iframe y no lo dejaría achicarse.
        const height = document.body.offsetHeight;
        ALLOWED_ORIGINS.forEach((origin) => {
          try {
            window.parent.postMessage({ type: 'logos-mep-resize', height }, origin);
          } catch {}
        });
      });
    };

    sendHeight();
    const t1 = setTimeout(sendHeight, 500);
    const t2 = setTimeout(sendHeight, 1500);

    const observer = new ResizeObserver(sendHeight);
    observer.observe(document.body);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      observer.disconnect();
    };
  }, []);

  // Avisa a la pagina padre (Joomla) de clics a WhatsApp para registrarlos en GA4
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.(
        'a[href*="wa.me"],a[href*="wa.link"],a[href*="api.whatsapp.com"]',
      ) as HTMLAnchorElement | null;
      if (!a) return;
      ALLOWED_ORIGINS.forEach((origin) => {
        try {
          window.parent.postMessage({ type: 'logos-wa-click', href: a.href, app: location.hostname }, origin);
        } catch {}
      });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return null;
}
