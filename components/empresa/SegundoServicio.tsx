/* Página de unidad — segundo servicio.
   Para la unidad que se divide en dos servicios (Desarrollo Industrial:
   desarrollo llave en mano + construcción, remodelación y mantenimiento
   de naves). Video a la izquierda, con la foto de respaldo debajo
   mientras carga o si el archivo no existe; a la derecha, encabezado y
   capacidades numeradas. Sin overlays sobre la imagen. Sin
   `segundoServicio` en `lib/empresas.ts`, no se pinta. */
import React from "react";
import Image from "next/image";
import { SectionHeading } from "@/components/site/SectionHeading";
import { VideoFondo } from "@/components/site/VideoFondo";
import type { Empresa } from "@/lib/empresas";
import { conCursivas } from "@/lib/tipografia";

export function SegundoServicio({ empresa, fondo }: { empresa: Empresa; fondo: string }) {
  const s = empresa.segundoServicio;
  if (!s) return null;

  return (
    <section id="naves" className="hf-section" style={{ background: fondo }}>
      <div className="hf-container hf-grid-2" style={{ alignItems: "center" }}>
        <div data-reveal style={{ position: "relative", aspectRatio: "4 / 3", overflow: "hidden", background: "var(--neutral-900)" }}>
          <Image
            src={s.foto.src}
            alt={s.foto.alt}
            fill
            quality={90}
            sizes="(max-width: 860px) 100vw, 50vw"
            style={{ objectFit: "cover", objectPosition: s.foto.posicion ?? "50% 50%" }}
          />
          {s.video && <VideoFondo src={s.video} />}
        </div>

        <div>
          <SectionHeading eyebrow={`Servicio 02 · ${s.nombre}`} title={s.titulo} lead={s.entrada} maxWidth="620px" />
          <ol
            data-reveal-group
            style={{ listStyle: "none", margin: "var(--gap-block) 0 0", padding: 0, display: "flex", flexDirection: "column", gap: "var(--gap-stack)" }}
          >
            {s.servicios.map((x, i) => (
              <li
                key={x.titulo}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "var(--gap-item)",
                  paddingTop: "var(--gap-stack)",
                  borderTop: "1px solid var(--border-hair)",
                }}
              >
                <span className="t-label t-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="t-h3">{conCursivas(x.titulo)}</h3>
                <p className="t-small">{conCursivas(x.descripcion)}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
