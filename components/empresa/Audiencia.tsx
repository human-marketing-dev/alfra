/* Página de unidad — a quién sirve.
   Encabezado arriba (la promesa) y, debajo, dos columnas parejas: la
   fotografía de la unidad a la izquierda y, a la derecha, filas
   separadas por una línea fina: quién es, qué busca, el modelo y las
   pruebas publicables. Lo marcado «confirmar» (vacío) no se pinta. */
import React from "react";
import Image from "next/image";
import { SectionHeading } from "@/components/site/SectionHeading";
import type { Empresa } from "@/lib/empresas";
import { conCursivas } from "@/lib/tipografia";

function Fila({ etiqueta, children }: { etiqueta: string; children: React.ReactNode }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--gap-item)",
        paddingTop: "var(--gap-stack)",
        borderTop: "1px solid var(--border-hair)",
      }}
    >
      <div className="t-label">{etiqueta}</div>
      {children}
    </div>
  );
}

export function Audiencia({ empresa, fondo }: { empresa: Empresa; fondo: string }) {
  const { promesa, quien, busca } = empresa.audiencia;
  if (!promesa && !quien && !busca && !empresa.modeloReferencia) return null;
  // La foto propia de la sección se sirve tal cual (sin recomprimir); si
  // no hay, se usa la del hero optimizada por next/image.
  const propia = empresa.audienciaImagen;
  const foto = propia ? { ...propia, posicion: propia.posicion ?? "50% 50%" } : empresa.heroImagen;

  const filas = (
    <div data-reveal-group style={{ display: "flex", flexDirection: "column", gap: "var(--gap-stack)" }}>
      {quien && (
        <Fila etiqueta="Quién es">
          <p className="t-body">{conCursivas(quien)}</p>
        </Fila>
      )}
      {busca && (
        <Fila etiqueta="Qué busca">
          <p className="t-body">{conCursivas(busca)}</p>
        </Fila>
      )}
      {empresa.modeloReferencia && (
        <Fila etiqueta="Modelo">
          <p className="t-body">{conCursivas(empresa.modeloReferencia)}</p>
        </Fila>
      )}
      {empresa.pruebas.length > 0 && (
        <Fila etiqueta="Respaldo">
          <ul
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "var(--gap-item) var(--gap-stack)",
            }}
          >
            {empresa.pruebas.map((p) => (
              <li key={p} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                <span aria-hidden style={{ width: 14, height: 1, marginTop: "0.8em", flex: "none", background: "var(--brand-700)" }} />
                <span className="t-small">{p}</span>
              </li>
            ))}
          </ul>
        </Fila>
      )}
    </div>
  );

  return (
    <section className="hf-section" style={{ background: fondo }}>
      <div className="hf-container">
        <SectionHeading eyebrow="A quién sirve" title={promesa} maxWidth="760px" />
        <div className={foto ? "hf-grid-2" : undefined} style={{ marginTop: "var(--gap-block)", alignItems: "center" }}>
          {foto && (
            <div data-reveal style={{ position: "relative", aspectRatio: "4 / 3", overflow: "hidden" }}>
              <Image
                src={foto.src}
                alt={foto.alt}
                fill
                quality={90}
                unoptimized={Boolean(propia)}
                sizes="(max-width: 860px) 100vw, 50vw"
                style={{ objectFit: "cover", objectPosition: foto.posicion ?? "60% 50%" }}
              />
            </div>
          )}
          {filas}
        </div>
      </div>
    </section>
  );
}
