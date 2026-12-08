/* Página de contacto.

   Es la ruta única para quien llega sin destino definido: recoge la
   solicitud y en la primera conversación se define la unidad que la
   ejecuta. */
import type { Metadata } from "next";
import { EncabezadoPagina } from "@/components/site/EncabezadoPagina";
import { Formulario } from "@/components/contacto/Formulario";
import { DatosDirectos } from "@/components/contacto/DatosDirectos";
import { OtrasEmpresas } from "@/components/empresa/OtrasEmpresas";
import { jsonLd, schemaContacto } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Contacto",
  alternates: { canonical: "/contacto" },
  description:
    "Cuéntanos qué proyecto tienes en mente y te conectamos con la unidad de ALFRA Grupo Inmobiliario que lo resuelve. Monterrey, Nuevo León.",
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemaContacto()) }} />
      <EncabezadoPagina eyebrow="Contacto" titulo="Solicita | información.">
        <p className="t-lead measure">
          Cuéntanos qué proyecto tienes en mente y te conectamos con la unidad del grupo que lo resuelve. Si todavía no
          sabes por dónde entrar, escríbenos igual: para eso está el grupo completo.
        </p>
      </EncabezadoPagina>

      <section className="hf-section" style={{ background: "var(--bg-page)" }}>
        <div className="hf-container hf-grid-2" style={{ alignItems: "start" }}>
          <div>
            <h2 className="t-h2 t-dos-pesos">
              Cuéntanos qué <strong>tienes en mente.</strong>
            </h2>
            <p className="t-lead measure-sm" style={{ marginTop: "var(--gap-title)", marginBottom: "var(--gap-actions)" }}>
              Déjanos tus datos y te buscamos. En la primera conversación definimos qué unidad del grupo atiende tu
              proyecto.
            </p>
            <DatosDirectos />
          </div>
          <Formulario />
        </div>
      </section>

      <OtrasEmpresas
        eyebrow="Ir directo"
        title="O ve directo a la unidad | que resuelve tu frente."
        fondo="var(--bg-page-alt)"
      />
    </>
  );
}
