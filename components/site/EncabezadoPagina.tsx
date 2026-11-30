/* Encabezado de las páginas de servicio (contacto y legales).
   Bloque negro corto, sin foto, bajo el header transparente. Las páginas
   principales (inicio y unidades) usan en cambio el hero a pantalla
   completa. Misma escala que todo el sitio: antetítulo, t-h1 y entrada. */
import React from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { HeroFoto } from "@/components/site/HeroFoto";
import { dosPesos, tieneDosPesos } from "@/lib/tipografia";

export function EncabezadoPagina({
  eyebrow,
  titulo,
  children,
}: {
  eyebrow: string;
  /** Admite «fino | destacado». */
  titulo: string;
  /** Entrada (t-lead) o dato complementario. */
  children?: React.ReactNode;
}) {
  return (
    <HeroFoto bajoHeader>
      <div className="hf-container" style={{ paddingTop: "var(--hero-top)", paddingBottom: "var(--hero-bottom)" }}>
        <div className="hf-enter" style={{ maxWidth: "820px" }}>
          <Eyebrow style={{ marginBottom: "var(--gap-eyebrow)" }}>{eyebrow}</Eyebrow>
          <h1 className={tieneDosPesos(titulo) ? "t-h1 t-dos-pesos" : "t-h1"}>{dosPesos(titulo)}</h1>
          {children && <div style={{ marginTop: "var(--gap-title)" }}>{children}</div>}
        </div>
      </div>
    </HeroFoto>
  );
}
