/* Página de unidad — una por cada unidad de negocio del grupo.
   Todas comparten estructura: hero con el frente del sector, las cuatro
   capacidades que resuelve, el público al que sirve y la salida al resto
   del grupo. El contenido vive en `lib/empresas.ts`. */
import type { Metadata } from "next";
import { OG_BASE } from "@/lib/sitio";
import { notFound } from "next/navigation";
import { EMPRESAS, empresaPorSlug } from "@/lib/empresas";
import { EmpresaHero } from "@/components/empresa/EmpresaHero";
import { Servicios } from "@/components/empresa/Servicios";
import { Argumento } from "@/components/empresa/Argumento";
import { SegundoServicio } from "@/components/empresa/SegundoServicio";
import { Audiencia } from "@/components/empresa/Audiencia";
import { Cifras } from "@/components/empresa/Cifras";
import { Oferta } from "@/components/empresa/Oferta";
import { Etapas } from "@/components/empresa/Etapas";
import { Presencia } from "@/components/empresa/Presencia";
import { OtrasEmpresas } from "@/components/empresa/OtrasEmpresas";
import { Cierre } from "@/components/landing/Cierre";
import { jsonLd, schemaUnidad } from "@/lib/schema";

// Las unidades con página propia tienen su propia ruta estática y no
// pasan por esta plantilla.
export function generateStaticParams() {
  return EMPRESAS.filter((e) => !e.paginaPropia).map((e) => ({ slug: e.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/unidades/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const empresa = empresaPorSlug(slug);
  if (!empresa) return {};

  const title = `${empresa.nombre} · ${empresa.frente}`;
  const url = `/unidades/${empresa.slug}`;
  const images = empresa.heroImagen ? [{ url: empresa.heroImagen.src, alt: empresa.heroImagen.alt }] : undefined;
  return {
    title,
    description: empresa.resumen,
    alternates: { canonical: url },
    openGraph: { ...OG_BASE, url, title, description: empresa.resumen, images },
    twitter: { card: "summary_large_image", title, description: empresa.resumen, images },
  };
}

export default async function Page({ params }: PageProps<"/unidades/[slug]">) {
  const { slug } = await params;
  const empresa = empresaPorSlug(slug);
  if (!empresa) notFound();

  // Las secciones claras alternan fondo en el orden en que aparecen; las
  // que no tienen datos no cuentan. Etapas va en negro y no entra.
  const tiene = {
    cifras: (empresa.cifras?.length ?? 0) > 0,
    argumento: Boolean(empresa.argumentoCentral),
    oferta: Boolean(empresa.oferta),
    servicios: empresa.servicios.length > 0,
    segundo: Boolean(empresa.segundoServicio),
    audiencia: true,
    presencia: (empresa.presencia?.ubicaciones.length ?? 0) > 0,
    otras: true,
  };
  const orden = (Object.keys(tiene) as (keyof typeof tiene)[]).filter((k) => tiene[k]);
  const fondo = (k: keyof typeof tiene) => (Math.max(orden.indexOf(k), 0) % 2 === 0 ? "var(--bg-page)" : "var(--bg-page-alt)");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemaUnidad(empresa)) }} />
      <EmpresaHero empresa={empresa} />
      <Cifras empresa={empresa} fondo={fondo("cifras")} />
      <Argumento empresa={empresa} fondo={fondo("argumento")} />
      <Oferta empresa={empresa} fondo={fondo("oferta")} />
      <Servicios empresa={empresa} fondo={fondo("servicios")} />
      <SegundoServicio empresa={empresa} fondo={fondo("segundo")} />
      <Etapas empresa={empresa} />
      <Audiencia empresa={empresa} fondo={fondo("audiencia")} />
      <Presencia empresa={empresa} fondo={fondo("presencia")} />
      <OtrasEmpresas excluir={empresa.slug} fondo={fondo("otras")} />
      <Cierre origen={empresa.nombre} />
    </>
  );
}
