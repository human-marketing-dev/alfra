/* Landing · alianzas estratégicas, entre Unidades de negocio y Cómo
   trabajamos. Sólo logotipos (decisión del usuario, 2026-12-18): los
   aliados no se nombran en el copy. Mientras falte el archivo de un
   logotipo (`logo` vacío) se muestra su nombre en texto. */
import React from "react";
import { SectionHeading } from "@/components/site/SectionHeading";

/* `alto`: altura del logotipo en px, ajustada a ojo para que los cuatro
   pesen lo mismo (el de Human Marketing es muy horizontal). */
const ALIADOS: { nombre: string; logo?: string; alto: number }[] = [
  { nombre: "Grupo FAC", logo: "/logos/aliados/grupo-fac.webp", alto: 56 },
  { nombre: "DINSA", logo: "/logos/aliados/dinsa.webp", alto: 80 },
  { nombre: "MUGO", logo: "/logos/aliados/mugo.svg", alto: 96 },
  { nombre: "Human Marketing", logo: "/logos/aliados/human-marketing.webp", alto: 26 },
];

export function Alianzas() {
  return (
    <section id="alianzas" className="hf-section" style={{ background: "var(--bg-page)" }}>
      <div className="hf-container">
        <SectionHeading eyebrow="Alianzas estratégicas" title="Aliados que suman | a cada proyecto." />
        <div className="hf-cells-4" data-reveal-group style={{ marginTop: "var(--gap-block)" }}>
          {ALIADOS.map((a) => (
            <div key={a.nombre} className="hf-aliado">
              {a.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={a.logo} alt={a.nombre} loading="lazy" style={{ height: a.alto }} />
              ) : (
                <span className="t-h3" style={{ color: "var(--text-muted)" }}>{a.nombre}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
