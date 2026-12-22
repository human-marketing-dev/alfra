/* Página de unidad — qué resuelve.
   Las capacidades de la unidad como tarjetas numeradas. La retícula se
   ajusta a cuántas son (3 o 4). Sin servicios confirmados, no se pinta. */
import React from "react";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/site/SectionHeading";
import { enLetras, type Empresa } from "@/lib/empresas";
import { conCursivas } from "@/lib/tipografia";

export function Servicios({ empresa, fondo }: { empresa: Empresa; fondo: string }) {
  const n = empresa.servicios.length;
  if (n === 0) return null;

  return (
    <section
      id="servicios"
      className="hf-section"
      style={{ background: fondo }}
    >
      <div className="hf-container">
        {empresa.serviciosEncabezado ? (
          <SectionHeading
            eyebrow={empresa.serviciosEncabezado.antetitulo}
            title={empresa.serviciosEncabezado.titulo}
            lead={empresa.serviciosEncabezado.entrada}
            layout={empresa.serviciosEstilo === "celdas" && empresa.serviciosEncabezado.entrada ? "split" : "stack"}
          />
        ) : (
          <SectionHeading
            eyebrow={empresa.segundoServicio ? empresa.segundoServicio.primero : "Qué resuelve"}
            title={`El frente de ${empresa.nombreCorto}, | en ${enLetras(n)} capacidades.`}
          />
        )}

        {empresa.serviciosEstilo === "celdas" ? (
          <div className={n === 3 ? "hf-cells-3" : "hf-cells-4"} data-reveal-group style={{ marginTop: "var(--gap-block)" }}>
            {empresa.servicios.map((s, i) => (
              <div key={s.titulo} className="hf-servicio">
                {s.icono ? (
                  <Icon name={s.icono} size={32} stroke={1.25} style={{ color: "var(--brand-700)" }} />
                ) : (
                  <span className="t-label t-accent">{String(i + 1).padStart(2, "0")}</span>
                )}
                <div style={{ display: "flex", flexDirection: "column", gap: "var(--gap-item)" }}>
                  <h3 className="t-h3">{conCursivas(s.titulo)}</h3>
                  <p className="t-small">{conCursivas(s.descripcion)}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
        <div className={n === 3 ? "hf-grid-3" : "hf-grid-4"} data-reveal-group style={{ marginTop: "var(--gap-block)" }}>
          {empresa.servicios.map((s, i) => (
            <div
              key={s.titulo}
              className="hf-panel"
              style={{
                padding: "var(--pad-card)",
                display: "flex",
                flexDirection: "column",
                gap: "var(--gap-item)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "var(--gap-item)",
                }}
              >
                <span className="t-label t-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="t-h3">{conCursivas(s.titulo)}</h3>
              <p className="t-small">{conCursivas(s.descripcion)}</p>
            </div>
          ))}
        </div>
        )}
      </div>
    </section>
  );
}
