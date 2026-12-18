/* Vista previa de la reestructura de Residencial (2026-12-18). Fuera del
   índice de buscadores, del sitemap y del menú: solo se llega con el
   enlace. Al aprobarse, sus datos pasan a la unidad y esta ruta se borra. */
import type { Metadata } from "next";
import { RESIDENCIAL_PROPUESTA } from "@/lib/empresas";
import { PaginaUnidad } from "@/components/empresa/PaginaUnidad";

export const metadata: Metadata = {
  title: `${RESIDENCIAL_PROPUESTA.nombre} · Vista previa`,
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PaginaUnidad empresa={RESIDENCIAL_PROPUESTA} />;
}
