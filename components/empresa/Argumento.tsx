/* Página de unidad — argumento central.
   Sólo para la unidad que lo tiene en el brief (§5.3, Desarrollo
   Residencial): explica de dónde sale la ventaja antes de listar los
   servicios. Sin `argumentoCentral` en `lib/empresas.ts`, no se pinta. */
import React from "react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/Button";
import type { Empresa } from "@/lib/empresas";
import { conCursivas } from "@/lib/tipografia";

export function Argumento({
  empresa,
  fondo,
  datos = empresa.argumentoCentral,
}: {
  empresa: Empresa;
  fondo: string;
  /** Otro bloque con el mismo diseño, p. ej. `formaSecundaria`. */
  datos?: Empresa["argumentoCentral"];
}) {
  const argumento = datos;
  if (!argumento) return null;

  return (
    <section className="hf-section" style={{ background: fondo }}>
      <div className="hf-container hf-grid-2" style={{ alignItems: "start" }}>
        <SectionHeading eyebrow={argumento.antetitulo ?? "Por qué ahorras"} title={argumento.titulo} maxWidth="560px" />
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--gap-stack)" }}>
          {argumento.parrafos.map((p) => (
            <p key={p} className="t-body">
              {conCursivas(p)}
            </p>
          ))}
          {argumento.accion && (
            <div style={{ marginTop: "calc(var(--gap-actions) - var(--gap-stack))" }}>
              <Button href="#contacto">{argumento.accion}</Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
