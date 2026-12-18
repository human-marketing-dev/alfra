/* Página de unidad — hero.
   Foto a pantalla completa, como el inicio, pero con composición propia:
   un solo bloque de texto a la izquierda (sector, titular, entrada y
   acciones) y la ruta «Unidades / nombre» discreta abajo, con la misma escala que el inicio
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
    <HeroFoto disposicion="completa" foto={empresa.heroImagen} video={empresa.heroVideo} bajoHeader priority>
      <div
        className="hf-container hf-hero-pantalla"
        style={{ paddingTop: "var(--hero-top)", paddingBottom: "var(--hero-bottom)" }}
      >
        <div className="hf-enter hf-hero-texto hf-hero-unidad">
          <p className="t-eyebrow" style={{ marginBottom: "var(--gap-eyebrow)" }}>
            {empresa.frente}
          </p>

          {empresa.titular && <h1 className="t-h1 t-dos-pesos">{dosPesos(empresa.titular)}</h1>}

          {empresa.resumen && (
            <p className="t-lead measure" style={{ marginTop: "var(--gap-title)" }}>
              {conCursivas(empresa.resumen)}
            </p>
          )}

          <div style={{ display: "flex", gap: "var(--space-3)", flexWrap: "wrap", marginTop: "var(--gap-actions)" }}>
            <Button variant="primary" href="/contacto">
              Solicita información
            </Button>
            {empresa.servicios.length > 0 && (
              <Button variant="secondary" href="#servicios">
                {empresa.serviciosEncabezado?.antetitulo ?? "Qué resuelve"}
              </Button>
            )}
          </div>
        </div>

        {/* Ruta abajo, discreta: en qué unidad estás y regreso a todas. */}
        <nav aria-label="Ruta" className="t-label hf-hero-ruta">
          <Link href="/#unidades">Unidades</Link>
          <span aria-hidden>/</span>
          <span aria-current="page">{empresa.nombre}</span>
        </nav>
      </div>
    </HeroFoto>
  );
}
