/* Fondo de los paneles oscuros: negro con un degradado gris muy suave.
   Nunca azul: el azul ALFRA queda para botones y acentos. */
import React from "react";

export function DarkBackdrop({ tone = "negro" }: { tone?: "negro" | "grafito" }) {
  const base = tone === "grafito" ? "var(--neutral-900)" : "var(--neutral-950)";
  return (
    <>
      <div style={{ position: "absolute", inset: 0, background: base }} />
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(80% 70% at 85% 0%, rgba(255,255,255,0.06) 0%, transparent 65%), linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.35) 100%)",
        }}
      />
    </>
  );
}
