/* Pie de página en azul ALFRA — bloque 06 de la landing: boilerplate, accesos directos
   a las unidades de negocio y contacto. Los datos de contacto que siguen
   por confirmar (lib/grupo.ts) simplemente no se renderizan. */
import React from "react";
import Link from "next/link";
import { Logo } from "@/components/site/Logo";
import { EMPRESAS } from "@/lib/empresas";
import { BOILERPLATE, CONTACTO, GRUPO, correoHref, telefonoHref } from "@/lib/grupo";

export function SiteFooter() {
  const correo = correoHref();
  const telefono = telefonoHref();

  const heading: React.CSSProperties = { marginBottom: "var(--space-4)" };
  const item: React.CSSProperties = { textDecoration: "none", color: "var(--c-muted)" };

  return (
    <footer
      className="is-dark"
      style={{
        background: "var(--brand-700)",
        color: "var(--text-on-dark)",
        // Sobre azul, los grises se ven sucios: todo va en blanco con opacidad.
        ["--c-muted" as string]: "rgba(255,255,255,0.8)",
        ["--c-body" as string]: "rgba(255,255,255,0.9)",
        ["--c-line" as string]: "rgba(255,255,255,0.28)",
        paddingBlock: "var(--space-10) var(--space-6)",
      }}
    >
      <div className="hf-container">
        <div
          className="hf-grid-2"
          style={{ paddingBottom: "var(--space-9)", borderBottom: "1px solid var(--c-line)", alignItems: "start" }}
        >
          <div>
            <Logo marca="alfra" fondo="oscuro" alto={40} style={{ marginBottom: "var(--space-5)" }} />
            <p className="t-small t-muted" style={{ maxWidth: "480px" }}>
              {BOILERPLATE.corto}
            </p>
          </div>

          <div className="hf-grid-2" style={{ gap: "var(--space-6)" }}>
            <div>
              <div className="t-label" style={heading}>Unidades de negocio</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
                {EMPRESAS.map((e) => (
                  <Link key={e.slug} href={`/unidades/${e.slug}`} className="t-small" style={item}>
                    {e.nombre}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className="t-label" style={heading}>Contacto</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
                {correo && (
                  <a href={correo} className="t-small" style={{ ...item, display: "inline-flex", alignItems: "center", gap: "10px" }}>
                    {CONTACTO.correo}
                  </a>
                )}
                {telefono && (
                  <a href={telefono} className="t-small" style={{ ...item, display: "inline-flex", alignItems: "center", gap: "10px" }}>
                    {CONTACTO.telefono}
                  </a>
                )}
                <span className="t-small" style={{ ...item, display: "inline-flex", alignItems: "center", gap: "10px" }}>
                  {CONTACTO.ciudad}
                </span>
                <Link href="/contacto" className="t-small" style={{ ...item, color: "var(--neutral-0)", textDecoration: "underline", textUnderlineOffset: "4px" }}>
                  Solicita información
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: "var(--space-5)",
            flexWrap: "wrap",
            gap: "var(--space-4)",
          }}
        >
          <span className="t-label" style={{ letterSpacing: "0.08em", color: "rgba(255,255,255,0.7)" }}>
            © {new Date().getFullYear()} {GRUPO.nombre}
          </span>
          <nav aria-label="Legal" style={{ display: "flex", gap: "var(--gap-stack)", flexWrap: "wrap" }}>
            <Link href="/aviso-de-privacidad" className="t-small" style={item}>
              Aviso de privacidad
            </Link>
            <Link href="/terminos-y-condiciones" className="t-small" style={item}>
              Términos y condiciones
            </Link>
            {/* Crédito de la agencia: único enlace externo del sitio. */}
            <a href="https://humanmarketing.mx" target="_blank" rel="noopener" className="t-small" style={item}>
              SEO by Human Marketing
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
