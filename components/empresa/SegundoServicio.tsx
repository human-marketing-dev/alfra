/* Página de unidad — segundo servicio.
   Para la unidad que se divide en dos servicios (Desarrollo Industrial:
   desarrollo llave en mano + construcción, remodelación y mantenimiento
   de naves). En columna: encabezado (titular a la izquierda, entrada a
   la derecha), el video a lo ancho y las capacidades en tarjetas
   numeradas, como en «Qué resuelve». Con video, debajo va su primer
   cuadro (lib/video.ts) y no la foto; la foto sólo se usa sin video. Sin overlays. Sin
   `segundoServicio` en `lib/empresas.ts`, no se pinta. */
import React from "react";
import Image from "next/image";
import { SectionHeading } from "@/components/site/SectionHeading";
import { VideoFondo } from "@/components/site/VideoFondo";
import { posterDe } from "@/lib/video";
import type { Empresa } from "@/lib/empresas";
import { conCursivas } from "@/lib/tipografia";

export function SegundoServicio({ empresa, fondo }: { empresa: Empresa; fondo: string }) {
  const s = empresa.segundoServicio;
  if (!s) return null;
  const n = s.servicios.length;
  const media = s.video ? { src: posterDe(s.video), alt: "", posicion: "50% 50%" } : s.foto;

  return (
    <section id="naves" className="hf-section" style={{ background: fondo }}>
      <div className="hf-container">
        <SectionHeading eyebrow={s.nombre} title={s.titulo} lead={s.entrada} layout="split" />

        <div className="hf-media-ancha" data-reveal style={{ marginTop: "var(--gap-block)" }}>
          <Image
            src={media.src}
            alt={media.alt}
            fill
            quality={90}
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: media.posicion ?? "50% 50%" }}
          />
          {s.video && <VideoFondo src={s.video} />}
        </div>

        <div className={n === 4 ? "hf-grid-4" : "hf-grid-3"} data-reveal-group style={{ marginTop: "var(--gap-grid)" }}>
          {s.servicios.map((x, i) => (
            <div
              key={x.titulo}
              className="hf-panel"
              style={{ padding: "var(--pad-card)", display: "flex", flexDirection: "column", gap: "var(--gap-item)" }}
            >
              <span className="t-label t-accent" style={{ marginBottom: "var(--gap-item)" }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="t-h3">{conCursivas(x.titulo)}</h3>
              <p className="t-small">{conCursivas(x.descripcion)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
