/* Tarjeta de unidad de negocio con fotografía.

   «completa» (landing): foto, frente, nombre, texto de tarjeta y salida.
   «compacta» (cierre de páginas): foto más baja, frente y nombre.
   Sin foto queda un bloque gris liso. */
import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Empresa } from "@/lib/empresas";
import { conCursivas } from "@/lib/tipografia";

export function UnidadCard({ empresa, variante = "completa" }: { empresa: Empresa; variante?: "completa" | "compacta" }) {
  const compacta = variante === "compacta";
  // La foto propia de tarjeta se sirve tal cual (sin recomprimir); si no
  // hay, se usa la del hero optimizada por next/image.
  const propia = empresa.tarjetaImagen;
  const foto = propia
    ? { src: propia.src, posicion: propia.posicion ?? "50% 50%" }
    : empresa.heroImagen;

  return (
    <Link href={`/unidades/${empresa.slug}`} className="hf-card">
      <div
        style={{
          position: "relative",
          aspectRatio: compacta ? "16 / 9" : "16 / 8",
          overflow: "hidden",
          background: "var(--neutral-200)",
        }}
      >
        {foto ? (
          <Image
            src={foto.src}
            alt=""
            fill
            quality={90}
            unoptimized={Boolean(propia)}
            sizes={compacta ? "(max-width: 720px) 100vw, 33vw" : "(max-width: 860px) 100vw, 50vw"}
            style={{ objectFit: "cover", objectPosition: foto.posicion ?? "60% 50%" }}
          />
        ) : null}
      </div>

      <div
        style={{
          padding: "var(--pad-card)",
          display: "flex",
          flexDirection: "column",
          gap: "var(--gap-item)",
          flex: 1,
        }}
      >
        <span className="t-label t-accent t-heavy">{empresa.frente}</span>
        <h3 className="t-h3">{empresa.nombre}</h3>
        {!compacta && (
          <p className="t-small" style={{ flex: 1 }}>
            {conCursivas(empresa.tarjeta)}
          </p>
        )}
        <span className="hf-enlace" style={{ marginTop: "var(--gap-stack)" }}>
          Conocer la unidad
        </span>
      </div>
    </Link>
  );
}
