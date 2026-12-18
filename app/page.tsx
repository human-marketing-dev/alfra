/* Landing corporativa de ALFRA Grupo Inmobiliario.
   Orden (Brief Maestro §9): cobertura integral arriba, las unidades
   como rutas, pilares de capacidad (cómo trabajamos) y cierre de contacto. */
import { Hero } from "@/components/landing/Hero";
import { Grupo } from "@/components/landing/Grupo";
import { Empresas } from "@/components/landing/Empresas";
import { Alianzas } from "@/components/landing/Alianzas";
import { Pilares } from "@/components/landing/Pilares";
import { Cierre } from "@/components/landing/Cierre";

export default function Page() {
  return (
    <>
      <Hero />
      <Grupo />
      <Empresas />
      <Alianzas />
      <Pilares />
      <Cierre
        foto={{ src: "/fotos/cierre-inicio.webp", alt: "Vista aérea de una perforadora trabajando en obra", original: true }}
        origen="Inicio"
      />
    </>
  );
}
