/* ALFRA Button — el único botón del sitio.

   Un solo tamaño y dos variantes, iguales en todas las páginas:
   - primary: relleno azul ALFRA. La acción principal (también en el header).
   - secondary: contorno fino. Sobre claro va en negro; dentro de `.is-dark`
     (heros, cierre) se vuelve blanco solo.
   Sin íconos ni desplazamientos. Los estilos viven en `.hf-btn`
   (app/globals.css); aquí no se escriben colores ni tamaños. */
import React from "react";
import Link from "next/link";

export type ButtonVariant = "primary" | "secondary";

export interface ButtonProps {
  children?: React.ReactNode;
  variant?: ButtonVariant;
  /** Ocupa todo el ancho de su contenedor (formularios). */
  fullWidth?: boolean;
  disabled?: boolean;
  href?: string | null;
  onClick?: React.MouseEventHandler;
  target?: string;
  rel?: string;
  type?: "button" | "submit";
  className?: string;
  "aria-label"?: string;
}

export function Button({
  children,
  variant = "primary",
  fullWidth = false,
  disabled = false,
  href = null,
  onClick,
  type,
  className = "",
  ...rest
}: ButtonProps) {
  const clase = `hf-btn hf-btn--${variant}${fullWidth ? " hf-btn--block" : ""} ${className}`.trim();

  if (href) {
    // Las rutas internas navegan con <Link> para conservar el prefetch.
    const Tag: React.ElementType = href.startsWith("/") ? Link : "a";
    return (
      <Tag href={href} onClick={onClick} className={clase} {...rest}>
        {children}
      </Tag>
    );
  }
  return (
    <button type={type ?? "submit"} onClick={onClick} disabled={disabled} className={clase} {...rest}>
      {children}
    </button>
  );
}
