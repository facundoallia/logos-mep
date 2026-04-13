import type { Metadata } from 'next';
import './globals.css';
import { IframeResizer } from '@/components/IframeResizer';

export const metadata: Metadata = {
  title: 'Dólar MEP en Argentina | Cómo comprarlo, qué es y diferencias con CCL — Logos',
  description:
    'Todo sobre el dólar MEP: qué es, cómo comprarlo paso a paso, diferencias con el CCL y el blue, restricciones vigentes y bonos más usados. Asesoramiento personalizado para dolarizar tu cartera de forma legal.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <IframeResizer />
        {children}
      </body>
    </html>
  );
}
