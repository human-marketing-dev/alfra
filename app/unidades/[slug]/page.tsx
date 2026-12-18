/* Página de unidad — una por cada unidad de negocio del grupo.
   Todas comparten estructura: hero con el frente del sector, las cuatro
   capacidades que resuelve, el público al que sirve y la salida al resto
   del grupo. El contenido vive en `lib/empresas.ts`. */
import type { Metadata } from "next";
import { OG_BASE } from "@/lib/sitio";
import { notFound } from "next/navigation";
import { EMPRESAS, empresaPorSlug } from "@/lib/empresas";
import { PaginaUnidad } from "@/components/empresa/PaginaUnidad";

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

  return <PaginaUnidad empresa={empresa} />;
}
