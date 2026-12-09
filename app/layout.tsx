import './globals.css';
import type { Metadata } from 'next';
import localFont from 'next/font/local';

const inter = localFont({
  src: './fonts/Inter.woff2',
  weight: '100 900',
  variable: '--font-inter',
  display: 'swap',
});

const sora = localFont({
  src: './fonts/Sora.woff2',
  weight: '100 900',
  variable: '--font-sora',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://rennyardiladev.vercel.app'),
  title: 'Renny Ardila · Diseño de producto, desarrollo web y marketing',
  description:
    'Diseñador gráfico y desarrollador web. Del boceto del personaje a la tienda en línea: ilustración, fichas técnicas, empaque, desarrollo con Next.js y campañas en Meta, Google y TikTok.',
  keywords:
    'diseño gráfico, diseño de personajes, desarrollo web, Next.js, React, ilustración, e-commerce, marketing digital, Meta Ads, TikTok Ads, Bucaramanga, Colombia',
  authors: [{ name: 'Renny Ardila' }],
  openGraph: {
    title: 'Renny Ardila · Diseño de producto, desarrollo web y marketing',
    description:
      'Del boceto al producto vendido en línea. Ilustración, fichas técnicas, empaque, tiendas en línea y campañas.',
    type: 'website',
    locale: 'es_CO',
    url: 'https://rennyardiladev.vercel.app',
    siteName: 'Renny Ardila',
    images: [
      {
        url: '/fabricadepeluches.png',
        width: 1200,
        height: 630,
        alt: 'Portfolio Renny Ardila · Diseño y desarrollo web',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Renny Ardila · Diseño de producto, desarrollo web y marketing',
    description:
      'Diseñador gráfico y desarrollador web. Ilustración, fichas técnicas, empaque y tiendas en línea.',
    images: ['/fabricadepeluches.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${sora.variable}`}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
