import './globals.css';
// Identidad v10 (misma que console.swaraya.ai): fuentes self-hosted y tokens.
// Va DESPUÉS de globals.css para que su base prevalezca. Sustituye a v3.1.
import '../styles/v10.css';
import ChatWidget from '@/components/ChatWidget';
import BadgeRemover from '@/components/BadgeRemover';
// Tema: <html data-theme="noche|dia">. Primera visita → prefers-color-scheme;
// después, la cookie «tema». Se resuelve en <head> antes de pintar (sin parpadeo).
const TEMA_SCRIPT = `(function(){try{var m=document.cookie.match(/(?:^|; )tema=(noche|dia)/);var t=m?m[1]:(window.matchMedia('(prefers-color-scheme: light)').matches?'dia':'noche');document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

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
    // v10 · identidad noche: «s» marfil con bit lima sobre carbón.
    icon: [
      { url: '/favicon-noche-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-noche-16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-noche-512.png', sizes: '512x512', type: 'image/png' },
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
    <html lang="es-MX" data-theme="noche" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: TEMA_SCRIPT }} />
        <link rel="preload" href="/fonts/archivo-latin-wdth-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/manrope-latin-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>
        {children}
        <ChatWidget />
        <BadgeRemover />
      </body>
    </html>
  );
}
