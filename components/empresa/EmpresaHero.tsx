/* Página de unidad — hero.
   Foto a pantalla completa, como el inicio, pero con composición propia:
   ruta «Unidades / nombre» arriba y un solo bloque de texto a la
   izquierda, abierto por una línea fina, con la misma escala que el inicio
   (titular t-h1, entrada t-lead), que reparte titular y entrada en dos
   columnas. */
import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { HeroFoto } from "@/components/site/HeroFoto";
import type { Empresa } from "@/lib/empresas";
import { conCursivas, dosPesos } from "@/lib/tipografia";

export function EmpresaHero({ empresa }: { empresa: Empresa }) {
  return (
    <HeroFoto disposicion="completa" foto={empresa.heroImagen} bajoHeader priority>
      <div
        className="hf-container hf-hero-pantalla"
        style={{ paddingTop: "var(--hero-top)", paddingBottom: "var(--hero-bottom)" }}
      >
        {/* Ruta arriba: dice en qué unidad estás y regresa a todas. */}
        <nav aria-label="Ruta" className="t-label hf-hero-ruta">
          <Link href="/#unidades">Unidades</Link>
          <span aria-hidden>/</span>
          <span aria-current="page">{empresa.nombre}</span>
        </nav>

        <div className="hf-enter hf-hero-texto hf-hero-unidad">
          <p className="t-eyebrow" style={{ marginBottom: "var(--gap-stack)" }}>
            {empresa.frente}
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
                style={{ color: "var(--neutral-0)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.5)" }}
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
