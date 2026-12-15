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

  // Las secciones alternan fondo claro y alterno en el orden en que se
  // pintan; las que la unidad no tiene no cuentan.
  const fondos = ["var(--bg-page)", "var(--bg-page-alt)"];
  let n = 0;
  const siguiente = () => fondos[n++ % 2];
  const fArgumento = empresa.argumentoCentral ? siguiente() : fondos[0];
  const fServicios = siguiente();
  const fSegundo = empresa.segundoServicio ? siguiente() : fondos[0];
  const fAudiencia = siguiente();
  const fPresencia = siguiente();
  const fOtras = siguiente();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemaUnidad(empresa)) }} />
      <EmpresaHero empresa={empresa} />
      <Argumento empresa={empresa} fondo={fArgumento} />
      <Servicios empresa={empresa} fondo={fServicios} />
      <SegundoServicio empresa={empresa} fondo={fSegundo} />
      <Audiencia empresa={empresa} fondo={fAudiencia} />
      <Presencia empresa={empresa} fondo={fPresencia} />
      <OtrasEmpresas excluir={empresa.slug} fondo={fOtras} />
      <Cierre origen={empresa.nombre} />
    </>
  );
}
