/* Página de unidad — hero.
   Breve a propósito: regreso a las unidades, nombre, titular, entrada y
   llamadas a la acción. El frente del sector ya lo dicen la tarjeta y el
   menú; la foto de la unidad va de fondo. */
import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { HeroFoto } from "@/components/site/HeroFoto";
import type { Empresa } from "@/lib/empresas";
import { conCursivas, dosPesos } from "@/lib/tipografia";

export function EmpresaHero({ empresa }: { empresa: Empresa }) {
  return (
    <HeroFoto foto={empresa.heroImagen} bajoHeader priority>
      <div className="hf-container hf-hero-pantalla" style={{ paddingTop: "var(--hero-top)", paddingBottom: "var(--hero-bottom)" }}>
        <Link
          href="/#unidades"
          className="t-label"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            marginBottom: "auto",
            paddingBottom: "var(--gap-stack)",
            textDecoration: "none",
          }}
        >
          Volver a las unidades
        </Link>

        <div className="hf-enter hf-hero-texto">
          <p className="t-eyebrow" style={{ marginBottom: "var(--gap-stack)" }}>
            {empresa.nombre}
          </p>

          {empresa.titular && <h1 className="t-h1 t-dos-pesos">{dosPesos(empresa.titular)}</h1>}

          {empresa.resumen && (
            <p className="t-lead measure" style={{ marginTop: "var(--gap-title)" }}>
              {conCursivas(empresa.resumen)}
            </p>
          )}

          <div style={{ display: "flex", gap: "var(--space-3)", flexWrap: "wrap", marginTop: "var(--gap-actions)" }}>
            <Button variant="primary" size="lg" href="/contacto">
              Solicita información
            </Button>
            {empresa.servicios.length > 0 && (
              <Button
                variant="ghost"
                size="lg"
                href="#servicios"
                style={{ color: "var(--neutral-0)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.4)" }}
              >
                Qué resuelve
              </Button>
            )}
          </div>
        </div>
      </div>
    </HeroFoto>
  );
}
