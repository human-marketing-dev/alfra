/* Bloque de cierre — ruta de contacto. Se usa al final de la landing y
   de cada página de unidad: texto a la izquierda y el formulario de
   contacto a la derecha. `origen` viaja en la solicitud para saber desde
   qué página llegó. Con `foto`, es una banda fotográfica.
   El botón de WhatsApp sólo aparece con el número confirmado. */
import React from "react";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/site/SectionHeading";
import { HeroFoto, type FotoFondo } from "@/components/site/HeroFoto";
import { Formulario } from "@/components/contacto/Formulario";
import { whatsappHref } from "@/lib/grupo";

export function Cierre({ foto, origen }: { foto?: FotoFondo; origen: string }) {
  const whatsapp = whatsappHref();

  return (
    <HeroFoto id="contacto" foto={foto} disposicion="fondo" tone="grafito">
      <div className="hf-container hf-section hf-grid-2" style={{ alignItems: "start" }}>
        <div>
          <SectionHeading
            eyebrow="Contacto"
            title="Traes una oportunidad. | La ejecuta todo el grupo."
            lead="Cuéntanos qué proyecto tienes en mente y te conectamos con la unidad del grupo que lo resuelve."
          />
          {whatsapp && (
            <div style={{ marginTop: "var(--gap-actions)" }}>
              <Button variant="secondary" href={whatsapp} target="_blank" rel="noopener noreferrer">
                Escribir por WhatsApp
              </Button>
            </div>
          )}
        </div>
        <div data-reveal>
          <Formulario origen={origen} />
        </div>
      </div>
    </HeroFoto>
  );
}
