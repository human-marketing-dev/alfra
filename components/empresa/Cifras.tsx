/* Página de unidad — cifras.
   Franja de datos bajo el hero, con el mismo `Stat` del bloque del grupo
   en el inicio. Sólo cifras confirmadas (`cifras` en `lib/empresas.ts`);
   sin ellas, no se pinta. */
import React from "react";
import { Stat } from "@/components/ui/Stat";
import type { Empresa } from "@/lib/empresas";

export function Cifras({ empresa, fondo }: { empresa: Empresa; fondo: string }) {
  const cifras = empresa.cifras ?? [];
  if (cifras.length === 0) return null;

  return (
    <section className="hf-section" style={{ background: fondo }}>
      <div className="hf-container">
        <div className="hf-cells-3" data-reveal-group>
          {cifras.map((c) => (
            <div key={c.etiqueta} style={{ background: "var(--surface)", padding: "var(--pad-card)" }}>
              <Stat value={c.valor} label={c.etiqueta} sublabel={c.detalle} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
