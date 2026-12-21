/* Página de unidad — sección negra de pasos.
   Un proceso por etapas o, en Residencial, la solución integral: un paso
   previo que no es servicio (`inicio`, marcado aparte) y después los
   servicios. Mismo trazo de líneas que los pilares del inicio. Datos en
   `etapas` (`lib/empresas.ts`); sin ellos, no se pinta. */
import React from "react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/Button";
import type { Empresa, Servicio } from "@/lib/empresas";
import { conCursivas } from "@/lib/tipografia";

function Paso({ etiqueta, paso, acento }: { etiqueta: string; paso: Servicio; acento: boolean }) {
  return (
    <li
      style={{
        paddingTop: "var(--pad-card)",
        borderTop: "1px solid var(--c-line)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--gap-item)",
      }}
    >
      <span className={acento ? "t-label t-accent" : "t-label"}>{etiqueta}</span>
      <h3 className="t-h3">{conCursivas(paso.titulo)}</h3>
      <p className="t-small">{conCursivas(paso.descripcion)}</p>
    </li>
  );
}

export function Etapas({ empresa }: { empresa: Empresa }) {
  const etapas = empresa.etapas;
  if (!etapas || etapas.pasos.length === 0) return null;
  const total = etapas.pasos.length + (etapas.inicio ? 1 : 0);
  const etiqueta = etapas.etiquetaPaso ?? "Etapa";

  return (
    <section className="is-dark hf-section" style={{ background: "var(--neutral-950)" }}>
      <div className="hf-container">
        <SectionHeading eyebrow={etapas.antetitulo} title={etapas.titulo} lead={etapas.entrada} />
        <ol
          className={total === 5 ? "hf-grid-5" : "hf-grid-4"}
          data-reveal-group
          style={{ listStyle: "none", margin: "var(--gap-block) 0 0", padding: 0 }}
        >
          {etapas.inicio && <Paso etiqueta={etapas.inicio.etiqueta} paso={etapas.inicio} acento={false} />}
          {etapas.pasos.map((p, i) => (
            <Paso key={p.titulo} etiqueta={`${etiqueta} ${String(i + 1).padStart(2, "0")}`.trim()} paso={p} acento />
          ))}
        </ol>
        {etapas.accion && (
          <div style={{ marginTop: "var(--gap-actions)" }}>
            <Button href="#contacto">{etapas.accion}</Button>
          </div>
        )}
      </div>
    </section>
  );
}
