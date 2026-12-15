/* Página de unidad — producto destacado.
   Texto a la izquierda y, a la derecha, un banner vertical: foto limpia
   (sin velo) arriba y la ficha en negro abajo, con precio, ubicación,
   medidas y qué incluye. Datos en `oferta` (`lib/empresas.ts`). */
import React from "react";
import Image from "next/image";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/Button";
import type { Empresa } from "@/lib/empresas";

export function Oferta({ empresa, fondo }: { empresa: Empresa; fondo: string }) {
  const oferta = empresa.oferta;
  if (!oferta) return null;
  const { banner } = oferta;

  return (
    <section className="hf-section" style={{ background: fondo }}>
      <div className="hf-container hf-grid-2" style={{ alignItems: "center" }}>
        <div>
          <SectionHeading eyebrow={oferta.antetitulo} title={oferta.titulo} lead={oferta.entrada} maxWidth="560px" />
          <div style={{ marginTop: "var(--gap-actions)" }}>
            <Button href="#contacto">{oferta.accion}</Button>
          </div>
        </div>

        <aside className="hf-oferta" data-reveal aria-label={`${banner.producto} desde ${banner.precio}`}>
          <div style={{ position: "relative", aspectRatio: "4 / 3", overflow: "hidden" }}>
            <Image
              src={banner.imagen.src}
              alt={banner.imagen.alt}
              fill
              quality={90}
              sizes="(max-width: 860px) 100vw, 460px"
              style={{ objectFit: "cover", objectPosition: banner.imagen.posicion ?? "50% 50%" }}
            />
          </div>
          <div
            className="is-dark"
            style={{
              background: "var(--neutral-950)",
              padding: "var(--pad-card)",
              display: "flex",
              flexDirection: "column",
              gap: "var(--gap-stack)",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--gap-item)" }}>
              <div className="t-label t-accent">{banner.producto}</div>
              <div>
                <div className="t-small t-muted">desde</div>
                <div className="t-stat">{banner.precio}</div>
              </div>
              <p className="t-body">en {banner.ubicacion}</p>
            </div>
            <p className="t-small" style={{ paddingTop: "var(--gap-stack)", borderTop: "1px solid var(--c-line)" }}>
              {banner.medidas.join(" | ")}
            </p>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "var(--gap-item)" }}>
              {banner.incluye.map((x) => (
                <li key={x} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                  <span aria-hidden style={{ width: 14, height: 1, marginTop: "0.8em", flex: "none", background: "var(--brand-700)" }} />
                  <span className="t-small">{x}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
