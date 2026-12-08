import type { Metadata } from "next";
import localFont from "next/font/local";
import { Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Reveal } from "@/components/site/Reveal";
import { EMPRESAS, enLetras } from "@/lib/empresas";
import { GRUPO } from "@/lib/grupo";
import { jsonLd, schemaGrupo } from "@/lib/schema";
import { OG_BASE, SITE_URL } from "@/lib/sitio";

/* Títulos: Cormorant Garamond (serif). Texto, etiquetas y botones:
   Object Sans. `app/globals.css` mapea --font-display a Cormorant. */
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

/* Object Sans es la familia del texto. Sólo hay dos pesos
   (Regular y Heavy, con sus itálicas), así que cada archivo cubre un
   rango: 100–650 usa Regular y 651–900 usa Heavy. Así un `font-weight`
   de 500/600 no hace que el navegador simule negritas. `app/globals.css`
   la mapea a --font-display / --font-sans / --font-serif / --font-mono. */
const objectSans = localFont({
  variable: "--font-object-sans",
  display: "swap",
  src: [
    { path: "./fonts/ObjectSans-Regular.woff2", weight: "100 650", style: "normal" },
    { path: "./fonts/ObjectSans-Slanted.woff2", weight: "100 650", style: "italic" },
    { path: "./fonts/ObjectSans-Heavy.woff2", weight: "651 900", style: "normal" },
    { path: "./fonts/ObjectSans-HeavySlanted.woff2", weight: "651 900", style: "italic" },
  ],
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

const DESCRIPCION = `ALFRA Grupo Inmobiliario opera ${enLetras(EMPRESAS.length)} unidades de negocio especializadas: asesoría inmobiliaria, desarrollo industrial, desarrollo residencial e inversión. Monterrey, Nuevo León.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: GRUPO.nombre,
  alternates: { canonical: "/" },
  openGraph: { ...OG_BASE, url: "/", title: "ALFRA Grupo Inmobiliario", description: DESCRIPCION },
  twitter: { card: "summary_large_image", title: "ALFRA Grupo Inmobiliario", description: DESCRIPCION },
  title: {
    default: `ALFRA Grupo Inmobiliario | Grupo inmobiliario integral en Monterrey`,
    template: "%s | ALFRA Grupo Inmobiliario",
  },
  description: DESCRIPCION,
};

const SCHEMA_GRUPO = schemaGrupo(EMPRESAS, DESCRIPCION);

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${objectSans.variable} ${cormorant.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(SCHEMA_GRUPO) }}
        />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <Reveal />
      </body>
    </html>
  );
}
