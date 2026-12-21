/* Cuerpo de la página de unidad, compartido por /unidades/[slug] y por
   las vistas previas (/vista-previa/*). */
import React from "react";
import type { Empresa } from "@/lib/empresas";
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

export function PaginaUnidad({ empresa }: { empresa: Empresa }) {
  // Las secciones claras alternan fondo en el orden en que aparecen; las
  // que no tienen datos no cuentan. Etapas va en negro y no entra.
  const tiene = {
    cifras: (empresa.cifras?.length ?? 0) > 0,
    argumento: Boolean(empresa.argumentoCentral),
    oferta: Boolean(empresa.oferta),
    servicios: empresa.servicios.length > 0,
    segundo: Boolean(empresa.segundoServicio),
    forma: Boolean(empresa.formaSecundaria),
    audiencia: Boolean(empresa.audiencia.promesa || empresa.audiencia.quien || empresa.audiencia.busca),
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
      {empresa.formaSecundaria && <Argumento empresa={empresa} datos={empresa.formaSecundaria} fondo={fondo("forma")} />}
      <Audiencia empresa={empresa} fondo={fondo("audiencia")} />
      <Presencia empresa={empresa} fondo={fondo("presencia")} />
      <OtrasEmpresas excluir={empresa.slug} fondo={fondo("otras")} />
      <Cierre origen={empresa.nombre} />
    </>
  );
}