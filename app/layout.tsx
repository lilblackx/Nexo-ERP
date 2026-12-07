import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { SITE_NAME, SITE_TITLE, siteDescription, softwareJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/config";

/*
 * Tipografía de la landing: la misma del sitio publicado.
 * - Bricolage Grotesque: titulares (semibold), con carácter y buen peso.
 * - Instrument Sans: texto, sobria y muy legible, con ñ y tildes bien resueltas.
 * - IBM Plex Mono: cifras tabulares de aspecto contable para tasas, montos y códigos.
 * Autoalojadas con next/font. `subsets` solo decide qué archivos se precargan: el CSS trae igual todos los
 * subconjuntos con su unicode-range, y el navegador baja latin-ext solo si una página lo usa. `latin` ya cubre
 * la ñ, las tildes, ¿ ¡ y el €, así que se precarga solo ese, y solo de las dos fuentes del primer pantallazo
 * (titular y texto). La mono (cifras pequeñas) no se precarga: precargar las 8 variantes competía con el CSS y el JS.
 * Los AppFrame usan la tipografía de la app (Segoe UI / system-ui), sin webfonts adicionales.
 *
 * Nota: en builds hechos en Windows, Next 15.5 no emite los <link rel="preload"> de fuentes (su plugin busca
 * "/next-font-loader/index.js?" con barra normal). En Cloudflare Pages (Linux) sí salen.
 */
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const sans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

// Marca que hay JS antes del primer pintado: las animaciones de entrada solo ocultan contenido con `.js`.
const JS_FLAG = "document.documentElement.classList.add('js')";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: siteDescription(),
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_VE",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: siteDescription(),
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: siteDescription(),
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0D47A1",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: JS_FLAG cambia la clase de <html> antes de hidratar.
    <html lang="es-VE" className={`${display.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG }} />
      </head>
      <body>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
        >
          Saltar al contenido
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd()) }}
        />
      </body>
    </html>
  );
}
