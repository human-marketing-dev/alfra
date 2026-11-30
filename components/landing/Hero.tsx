/* Landing · bloque 01 — Hero.
   Imagen (o video, ruta en `HERO_INICIO`, lib/grupo.ts) a todo el ancho
   y alto de la pantalla, bajo el header transparente. El titular va
   abajo a la izquierda y la entrada con las acciones a la derecha.
   Mientras el video no exista, se ve la foto. */
import React from "react";
import { EMPRESAS, enLetras } from "@/lib/empresas";
import { HERO_INICIO } from "@/lib/grupo";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { HeroFoto } from "@/components/site/HeroFoto";

export function Hero() {
  return (
    <HeroFoto
      disposicion="completa"
      bajoHeader
      priority
      id="top"
      foto={HERO_INICIO.foto}
      video={HERO_INICIO.video}
    >
      <div className="hf-container hf-hero-completo-cuerpo">
        <div className="hf-enter hf-hero-completo-grid">
          <div>
            <Eyebrow style={{ marginBottom: "var(--gap-eyebrow)" }}>Grupo inmobiliario integral · Monterrey</Eyebrow>
            <h1 className="t-h1 t-dos-pesos">
              Convertimos oportunidades <strong>inmobiliarias en negocio.</strong>
            </h1>
          </div>
          <div>
            <p className="t-lead" style={{ maxWidth: "480px" }}>
              ALFRA Grupo Inmobiliario opera {enLetras(EMPRESAS.length)} unidades de negocio especializadas: asesoría
              inmobiliaria, desarrollo industrial, desarrollo residencial e inversión.
            </p>
            <div style={{ display: "flex", gap: "var(--space-3)", flexWrap: "wrap", marginTop: "var(--gap-actions)" }}>
              <Button variant="primary" href="/#unidades">
                Ver las unidades
              </Button>
              <Button variant="secondary" href="/contacto">
                Solicita información
              </Button>
            </div>
          </div>
        </div>
      </div>
    </HeroFoto>
  );
}
