/* Página de unidad — producto con nombre propio (ALFRA Integral en
   Residencial). Más peso que los servicios: sección negra, foto limpia
   a un lado y, al otro, qué incluye y su propio botón. Datos en
   `producto` (`lib/empresas.ts`); sin ellos, no se pinta. */
import React from "react";
import Image from "next/image";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/Button";
import type { Empresa } from "@/lib/empresas";
import { conCursivas } from "@/lib/tipografia";

export function Producto({ empresa }: { empresa: Empresa }) {
  const producto = empresa.producto;
  if (!producto) return null;

  return (
    <section id="producto" className="is-dark hf-section" style={{ background: "var(--neutral-950)" }}>
      <div className="hf-container hf-grid-2" style={{ alignItems: "stretch" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <SectionHeading eyebrow={producto.antetitulo} title={producto.titulo} lead={producto.entrada} maxWidth="600px" />
          <div className="t-label" style={{ marginTop: "var(--gap-block)" }}>
            Qué incluye
          </div>
          <ul data-reveal-group style={{ listStyle: "none", margin: "var(--gap-item) 0 0", padding: 0 }}>
            {producto.incluye.map((x, i) => (
              <li
                key={x.titulo}
                style={{
                  display: "grid",
                  gridTemplateColumns: "40px minmax(0, 1fr)",
                  gap: "var(--gap-item)",
                  padding: "var(--gap-stack) 0",
                  borderTop: "1px solid var(--c-line)",
                }}
              >
                <span className="t-label t-accent">{String(i + 1).padStart(2, "0")}</span>
                <div style={{ display: "flex", flexDirection: "column", gap: "var(--gap-item)" }}>
                  <h3 className="t-h3">{conCursivas(x.titulo)}</h3>
                  <p className="t-small">{conCursivas(x.descripcion)}</p>
                </div>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: "var(--gap-actions)" }}>
            <Button href="#contacto">{producto.accion}</Button>
          </div>
        </div>
        <div data-reveal style={{ position: "relative", minHeight: 420, overflow: "hidden" }}>
          <Image
            src={producto.imagen.src}
            alt={producto.imagen.alt}
            fill
            quality={90}
            sizes="(max-width: 860px) 100vw, 50vw"
            style={{ objectFit: "cover", objectPosition: producto.imagen.posicion ?? "50% 50%" }}
          />
        </div>
      </div>
    </section>
  );
}
