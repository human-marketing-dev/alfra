/* Panel oscuro con fotografía opcional.

   Una sola pieza para todo panel oscuro del sitio:
   - «completa»: la foto (o el video) llena todo el hero, a lo ancho y
     bajo el header transparente. Un degradado negro desde abajo a la
     izquierda le da lectura al texto. Es el hero del inicio.
   - «dividida»: texto en un bloque negro sólido y la foto limpia al
     lado, a sangre hacia el borde derecho. Heros de las unidades.
   - «fondo»: la foto detrás del texto con velo negro. Último CTA.
   Los degradados y velos son siempre negro/gris, nunca azul. Envuelve el
   contenido en `.is-dark`, así que la tipografía se invierte sola. */
import React from "react";
import Image from "next/image";
import { DarkBackdrop } from "@/components/site/DarkBackdrop";
import { VideoFondo } from "@/components/site/VideoFondo";
import { posterDe } from "@/lib/video";

export interface FotoFondo {
  src: string;
  alt: string;
  /** object-position de la foto. */
  posicion?: string;
  /** Servir el archivo tal cual, sin que next/image lo recomprima. */
  original?: boolean;
}

export interface HeroFotoProps {
  foto?: FotoFondo;
  /** Ruta de un video (mp4). Con video, la foto no se pinta: debajo va
      el primer cuadro del propio video (lib/video.ts), para que no se vea
      otra imagen antes de que arranque. */
  video?: string;
  disposicion?: "completa" | "dividida" | "fondo";
  tone?: "negro" | "grafito";
  /** El hero de página se mete bajo el header transparente. */
  bajoHeader?: boolean;
  priority?: boolean;
  id?: string;
  className?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

const VELO = "linear-gradient(180deg, rgba(10,10,10,0.72) 0%, rgba(10,10,10,0.8) 100%)";

/* Degradado del hero a pantalla completa: arriba, una sombra corta para
   el header; abajo a la izquierda, donde va el texto, negro más denso. */
const DEGRADADO_COMPLETA = [
  "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 22%)",
  "linear-gradient(0deg, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.35) 45%, rgba(0,0,0,0) 75%)",
  "linear-gradient(90deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 65%)",
].join(", ");

export function HeroFoto({
  foto,
  video,
  disposicion = "dividida",
  tone = "negro",
  bajoHeader = false,
  priority = false,
  id,
  className = "",
  children,
  style = {},
}: HeroFotoProps) {
  const hayMedia = Boolean(foto || video);
  // Con video, el fondo es su primer cuadro y no la foto: así no aparece
  // una imagen distinta mientras el video carga.
  const fondo: FotoFondo | undefined = video ? { src: posterDe(video), alt: "", posicion: "50% 50%" } : foto;
  const media = (
    <>
      {fondo && (
        <Image
          src={fondo.src}
          alt={fondo.alt}
          fill
          priority={priority}
          quality={90}
          unoptimized={fondo.original}
          // En el hero dividido la foto llena una columna alta y angosta:
          // con object-fit: cover se escala por la altura, así que se ve
          // más ancha que la columna. Se pide casi el ancho de la pantalla
          // para que en pantallas retina no se agrande una versión chica.
          sizes={disposicion === "dividida" ? "(max-width: 1080px) 100vw, 80vw" : "100vw"}
          // Sin acercamiento lento bajo el video: el cuadro tiene que
          // coincidir con el video cuando éste aparece.
          className={disposicion === "completa" && !video ? "hf-hero-foto-lenta" : undefined}
          style={{ objectFit: "cover", objectPosition: fondo.posicion ?? "60% 50%" }}
        />
      )}
      {video && <VideoFondo src={video} />}
    </>
  );

  if (disposicion === "dividida") {
    return (
      <section
        id={id}
        className={`is-dark hf-hero-dividido ${hayMedia ? "con-media" : ""} ${className}`}
        style={{ position: "relative", overflow: "hidden", marginTop: bajoHeader ? "-84px" : undefined, ...style }}
      >
        <DarkBackdrop tone={tone} />
        <div style={{ position: "relative" }}>{children}</div>
        {hayMedia && <div className="hf-hero-media">{media}</div>}
      </section>
    );
  }

  if (disposicion === "completa") {
    return (
      <section
        id={id}
        className={`is-dark hf-hero-completo ${className}`}
        style={{ position: "relative", overflow: "hidden", marginTop: bajoHeader ? "-84px" : undefined, ...style }}
      >
        <DarkBackdrop tone={tone} />
        {media}
        <div aria-hidden style={{ position: "absolute", inset: 0, background: DEGRADADO_COMPLETA }} />
        <div style={{ position: "relative" }}>{children}</div>
      </section>
    );
  }

  return (
    <section
      id={id}
      className={`is-dark ${className}`}
      style={{ position: "relative", overflow: "hidden", marginTop: bajoHeader ? "-84px" : undefined, ...style }}
    >
      <DarkBackdrop tone={tone} />
      {media}
      {hayMedia && <div aria-hidden style={{ position: "absolute", inset: 0, background: VELO }} />}
      <div style={{ position: "relative" }}>{children}</div>
    </section>
  );
}
