/* Página de unidad — cómo trabajamos.
   El proceso por etapas sobre negro, con el mismo trazo de líneas que los
   pilares del inicio. Datos en `etapas` (`lib/empresas.ts`); sin ellos,
   no se pinta. */
import React from "react";
import { SectionHeading } from "@/components/site/SectionHeading";
import type { Empresa } from "@/lib/empresas";
import { conCursivas } from "@/lib/tipografia";

export function Etapas({ empresa }: { empresa: Empresa }) {
  const etapas = empresa.etapas;
  if (!etapas || etapas.pasos.length === 0) return null;

  return (
    <section className="is-dark hf-section" style={{ background: "var(--neutral-950)" }}>
      <div className="hf-container">
        <SectionHeading eyebrow={etapas.antetitulo} title={etapas.titulo} lead={etapas.entrada} />
        <ol className="hf-grid-4" data-reveal-group style={{ listStyle: "none", margin: "var(--gap-block) 0 0", padding: 0 }}>
          {etapas.pasos.map((p, i) => (
            <li
              key={p.titulo}
              style={{
                paddingTop: "var(--pad-card)",
                borderTop: "1px solid var(--c-line)",
                display: "flex",
                flexDirection: "column",
                gap: "var(--gap-item)",
              }}
            >
              <span className="t-label t-accent">Etapa {i + 1}</span>
              <h3 className="t-h3">{conCursivas(p.titulo)}</h3>
              <p className="t-small">{conCursivas(p.descripcion)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
