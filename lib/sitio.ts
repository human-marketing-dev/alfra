/* URL pública del sitio, para metadatos, sitemap y robots.
   Por defecto es el dominio real; NEXT_PUBLIC_SITE_URL sólo hace falta
   para apuntar a otro (p. ej. un entorno de pruebas). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://alfragrupoinmobiliario.com").replace(/\/$/, "");

/** Base de Open Graph compartida; cada página la extiende. */
export const OG_BASE = {
  siteName: "ALFRA Grupo Inmobiliario",
  locale: "es_MX",
  type: "website",
} as const;
