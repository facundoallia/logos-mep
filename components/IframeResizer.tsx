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
        const height = Math.max(
          document.body.scrollHeight,
          document.documentElement.scrollHeight,
          document.body.offsetHeight,
        );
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

  return null;
}
