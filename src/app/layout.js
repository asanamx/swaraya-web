import './globals.css';
// Sistema v3.1 — fuente única de tokens. Va DESPUÉS de globals.css para
// que su base (body, enlaces, foco) prevalezca sobre el preflight.
import '../styles/tokens-v3.1.css';
import ChatWidget from '@/components/ChatWidget';
import BadgeRemover from '@/components/BadgeRemover';
import { Archivo, Manrope, IBM_Plex_Mono } from 'next/font/google';

// v10 · tipografía. Display = Archivo (eje wdth; se usa a font-stretch 125%
// y peso 500) · interfaz/cuerpo = Manrope · etiquetas/notas = IBM Plex Mono.
const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--f-archivo', display: 'swap' });
const manrope = Manrope({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--f-manrope', display: 'swap' });
const plex = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--f-plex', display: 'swap' });

/**
 * URL canónica del sitio.
 *
 * Prioridad:
 *   1. NEXT_PUBLIC_SITE_URL — dominio final de producción cuando esté listo
 *      (ej. https://swaraya.ai). Sobrescribe todo lo demás.
 *   2. NEXT_PUBLIC_BASE_URL — dominio actual del deploy (preview de
 *      Emergent hoy, Vercel mañana). Es lo que permite que la previsualización
 *      de OG funcione antes de publicar swaraya.ai.
 *   3. Fallback local para builds sin variables (ej. `next build` en CI).
 */
const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.NEXT_PUBLIC_BASE_URL ||
  'http://localhost:3000'
).replace(/\/+$/, ''); // sin trailing slash

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'swaraya | Agencia de Inteligencia Aplicada',
  description:
    'Destilamos el criterio de tu operación en sistemas que deciden con tu estándar. Precisión medida y aprobación humana antes de cada acción.',
  keywords:
    'inteligencia artificial, IA, agencia IA, machine learning, automatización, consultoría IA, desarrollo IA, investigación IA',
  authors: [{ name: 'swaraya' }],
  robots: 'index, follow',
  alternates: { canonical: '/' },
  manifest: '/manifest.json',
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/`,
    title: 'swaraya | Agencia de Inteligencia Aplicada',
    description:
      'Destilamos el criterio de tu operación en sistemas que deciden con tu estándar. Precisión medida y aprobación humana antes de cada acción.',
    locale: 'es_MX',
    siteName: 'swaraya',
    // URL absoluta y explícita hacia el endpoint dinámico de la imagen OG.
    // Se apunta al route handler `/api/og` en vez de la convención file-based
    // (`opengraph-image.js`) porque ésta resuelve la URL contra el host
    // interno del proceso y no respeta metadataBase detrás de un proxy.
    images: [
      {
        url: `${SITE_URL}/api/og`,
        width: 1200,
        height: 630,
        alt: 'swaraya — Agencia de Inteligencia Aplicada · Tu mejor criterio, aplicado todos los días.',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'swaraya | Agencia de Inteligencia Aplicada',
    description:
      'Destilamos el criterio de tu operación en sistemas que deciden con tu estándar. Precisión medida y aprobación humana antes de cada acción.',
    images: [`${SITE_URL}/api/og`],
  },
  icons: {
    // Favicon sin fondo: la «s» se adapta al tema de la pestaña (tinta en claro,
    // marfil en oscuro) con el bit lima. PNG con baldosa redondeada como respaldo
    // para navegadores sin soporte de SVG.
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml', sizes: 'any' },
      { url: '/favicon-tile-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-tile-16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon-noche.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      { rel: 'mask-icon', url: '/safari-pinned-tab.svg', color: '#C8E824' }, // --brote
    ],
  },
};

export const viewport = {
  themeColor: '#141414', // --carbon (los meta no resuelven variables CSS)
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${archivo.variable} ${manrope.variable} ${plex.variable}`}>
      <body>
        {children}
        <ChatWidget />
        <BadgeRemover />
      </body>
    </html>
  );
}
