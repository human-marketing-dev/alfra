/* Página de unidad — producto con nombre propio (ALFRA Integral en
   Residencial). Más peso que los servicios: sección negra con texto, botón y foto
   limpia en dos columnas, y abajo qué incluye en cuatro columnas. Datos en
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
      <div className="hf-container">
        <div className="hf-grid-2" style={{ alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <SectionHeading eyebrow={producto.antetitulo} title={producto.titulo} lead={producto.entrada} maxWidth="600px" />
            <div style={{ marginTop: "var(--gap-actions)" }}>
              <Button href="#contacto">{producto.accion}</Button>
            </div>
          </div>
          <div data-reveal style={{ position: "relative", aspectRatio: "4 / 3", overflow: "hidden" }}>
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
        <div className="t-label" style={{ marginTop: "var(--gap-block)" }}>
          Qué incluye
        </div>
        <ul
          className="hf-grid-4"
          data-reveal-group
          style={{ listStyle: "none", margin: "var(--gap-item) 0 0", padding: 0 }}
        >
          {producto.incluye.map((x, i) => (
            <li
              key={x.titulo}
              style={{
                paddingTop: "var(--pad-card)",
                borderTop: "1px solid var(--c-line)",
                display: "flex",
                flexDirection: "column",
                gap: "var(--gap-item)",
              }}
            >
              <span className="t-label t-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="t-h3">{conCursivas(x.titulo)}</h3>
              <p className="t-small">{conCursivas(x.descripcion)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
