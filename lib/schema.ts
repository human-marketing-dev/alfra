/* Datos estructurados (schema.org, JSON-LD).
   El grupo y el sitio se declaran una vez en el layout con un @id fijo;
   las páginas de unidad y de contacto los referencian por ese @id.
   Sin dirección ni teléfono confirmados (lib/grupo.ts): esos campos se
   omiten en vez de inventarse. Cuando existan, se agregan solos. */
import type { Empresa } from "@/lib/empresas";
import { BOILERPLATE, CONTACTO, GRUPO } from "@/lib/grupo";
import { SITE_URL } from "@/lib/sitio";

export const ID_GRUPO = `${SITE_URL}/#organizacion`;
export const ID_SITIO = `${SITE_URL}/#sitio`;

const AREA_SERVIDA = [
  { "@type": "City", name: "Monterrey" },
  { "@type": "State", name: "Nuevo León" },
];

const DIRECCION = {
  "@type": "PostalAddress",
  addressLocality: "Monterrey",
  addressRegion: "Nuevo León",
  addressCountry: "MX",
};

const contacto = () => ({
  ...(CONTACTO.correo ? { email: CONTACTO.correo } : {}),
  ...(CONTACTO.telefono ? { telephone: CONTACTO.telefono } : {}),
});

/* Tipo schema.org más preciso para cada unidad. */
const TIPO_UNIDAD: Record<string, string> = {
  "alfra-asesores-inmobiliarios": "RealEstateAgent",
  "alfra-desarrollo-industrial": "GeneralContractor",
  "alfra-desarrollo-residencial": "GeneralContractor",
  "alfra-capital": "FinancialService",
};

const idUnidad = (e: Empresa) => `${SITE_URL}/unidades/${e.slug}#organizacion`;

/** Grupo + sitio. Va en el layout, en todas las páginas. */
export function schemaGrupo(empresas: Empresa[], descripcion: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": ID_SITIO,
        url: SITE_URL,
        name: GRUPO.nombre,
        inLanguage: "es-MX",
        publisher: { "@id": ID_GRUPO },
      },
      {
        "@type": "RealEstateAgent",
        "@id": ID_GRUPO,
        name: GRUPO.nombre,
        alternateName: GRUPO.nombreCorto,
        url: SITE_URL,
        logo: `${SITE_URL}/icon.png`,
        image: `${SITE_URL}/opengraph-image.png`,
        description: descripcion,
        slogan: GRUPO.ideaRectora,
        address: DIRECCION,
        areaServed: AREA_SERVIDA,
        ...contacto(),
        subOrganization: empresas.map((e) => ({ "@id": idUnidad(e) })),
      },
    ],
  };
}

function migas(items: { nombre: string; ruta: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.nombre,
      item: `${SITE_URL}${it.ruta}`,
    })),
  };
}

/** Unidad de negocio + migas. Va en cada /unidades/<slug>. */
export function schemaUnidad(e: Empresa) {
  const url = `${SITE_URL}/unidades/${e.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": TIPO_UNIDAD[e.slug] ?? "Organization",
        "@id": idUnidad(e),
        name: e.nombre,
        url,
        description: e.resumen,
        ...(e.heroImagen ? { image: `${SITE_URL}${e.heroImagen.src}` } : {}),
        logo: `${SITE_URL}/icon.png`,
        address: DIRECCION,
        areaServed: AREA_SERVIDA,
        ...contacto(),
        parentOrganization: { "@id": ID_GRUPO },
      },
      {
        "@type": "WebPage",
        "@id": `${url}#pagina`,
        url,
        name: `${e.nombre} · ${e.frente}`,
        isPartOf: { "@id": ID_SITIO },
        about: { "@id": idUnidad(e) },
        inLanguage: "es-MX",
      },
      migas([
        { nombre: "Inicio", ruta: "" },
        { nombre: e.nombre, ruta: `/unidades/${e.slug}` },
      ]),
    ],
  };
}

/** Página de contacto + migas. */
export function schemaContacto() {
  const url = `${SITE_URL}/contacto`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${url}#pagina`,
        url,
        name: `Contacto · ${GRUPO.nombre}`,
        description: BOILERPLATE.corto,
        isPartOf: { "@id": ID_SITIO },
        about: { "@id": ID_GRUPO },
        inLanguage: "es-MX",
      },
      migas([
        { nombre: "Inicio", ruta: "" },
        { nombre: "Contacto", ruta: "/contacto" },
      ]),
    ],
  };
}

/** Serializa para <script type="application/ld+json">. */
export const jsonLd = (datos: object) => JSON.stringify(datos).replace(/</g, "\\u003c");
