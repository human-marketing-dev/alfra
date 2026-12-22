/* Página de unidad — producto con nombre propio (ALFRA Integral en
   Residencial). Más peso que los servicios: sección negra con la foto a sangre en
   media pantalla, el texto con la suma de lo que incluye y su botón, y
   abajo qué incluye en celdas contiguas. Datos en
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
    <section id="producto" className="is-dark" style={{ background: "var(--neutral-950)" }}>
      <div className="hf-producto">
        <div className="hf-producto-foto" data-reveal>
          <Image
            src={producto.imagen.src}
            alt={producto.imagen.alt}
            fill
            quality={90}
            sizes="(max-width: 860px) 100vw, 50vw"
            style={{ objectFit: "cover", objectPosition: producto.imagen.posicion ?? "50% 50%" }}
          />
        </div>
        <div className="hf-producto-texto">
          <SectionHeading eyebrow={producto.antetitulo} title={producto.titulo} lead={producto.entrada} maxWidth="600px" />
          {producto.formula && (
            <p className="t-label" style={{ marginTop: "var(--gap-stack)" }}>
              {producto.formula.join("  +  ")}
            </p>
          )}
          <div style={{ marginTop: "var(--gap-actions)" }}>
            <Button href="#contacto">{producto.accion}</Button>
          </div>
        </div>
      </div>
      <div className="hf-container" style={{ paddingBlock: "var(--gap-block) var(--section-y)" }}>
        <div className="t-label">Qué incluye</div>
        <ul
          className="hf-cells-4"
          data-reveal-group
          style={{ listStyle: "none", margin: "var(--gap-item) 0 0", padding: 0, ["--cell-line" as string]: "var(--c-line)" }}
        >
          {producto.incluye.map((x, i) => (
            <li key={x.titulo} className="hf-producto-celda">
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
