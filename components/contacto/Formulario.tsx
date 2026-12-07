"use client";

/* Formulario de contacto. Es el mismo en la página de contacto y en el
   último CTA del inicio y de cada unidad: nombre, correo, teléfono
   (opcional) y mensaje.

   `origen` dice desde qué página llega la solicitud (por ejemplo, el
   nombre de la unidad) y viaja en el correo; no se le pregunta al
   visitante. La entrega la resuelve `abrirCorreo` (lib/correo.ts).
   Mientras `CONTACTO.correo` siga marcado «confirmar» en lib/grupo.ts,
   el formulario no tiene destino y el envío queda deshabilitado. */
import React from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { CONTACTO } from "@/lib/grupo";
import { abrirCorreo } from "@/lib/correo";

/** «confirmar dominio» — el dominio del sitio, para el asunto del correo. */
const DOMINIO = "confirmar dominio";

const CAMPOS = [
  ["nombre", "Nombre"],
  ["correo", "Correo"],
  ["telefono", "Teléfono"],
  ["mensaje", "Mensaje"],
] as const;

export function Formulario({ origen = "Contacto" }: { origen?: string }) {
  const [enviado, setEnviado] = React.useState(false);
  const destino = CONTACTO.correo;

  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!destino) return;

    const datos = new FormData(e.currentTarget);
    const valor = (clave: string) => String(datos.get(clave) ?? "").trim();

    abrirCorreo(
      destino,
      `Nueva solicitud desde ${DOMINIO} — ${valor("nombre") || "sin nombre"}`,
      [
        ...CAMPOS.map(([clave, etiqueta]) => [etiqueta, valor(clave)] as [string, string]),
        ["Página", origen],
      ],
    );
    setEnviado(true);
  }

  if (enviado) {
    return (
      <div
        className="hf-panel"
        style={{
          padding: "var(--pad-card)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          gap: "var(--space-4)",
        }}
      >
        <h2 className="t-h3">
          Gracias.
        </h2>
        <p className="t-body">
          Abrimos tu programa de correo con la solicitud lista. Envíala y te conectamos con la unidad del grupo que
          resuelve tu proyecto.
        </p>
        <Button variant="secondary" type="button" onClick={() => setEnviado(false)}>
          Escribir otra solicitud
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={enviar}
      className="hf-panel"
      style={{
        padding: "var(--pad-card)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-4)",
      }}
    >
      <Input label="Nombre" name="nombre" placeholder="Tu nombre completo" autoComplete="name" required />
      <Input label="Correo" name="correo" type="email" placeholder="tu@correo.com" autoComplete="email" required />
      <Input label="Teléfono" name="telefono" type="tel" placeholder="Opcional" autoComplete="tel" />
      <Input
        label="Mensaje"
        name="mensaje"
        as="textarea"
        placeholder="Cuéntanos qué proyecto tienes en mente…"
        required
      />

      <Button
        variant="primary"
        fullWidth
        disabled={!destino}
      >
        Enviar solicitud
      </Button>

      {!destino && (
        <span className="t-small t-muted">
          El buzón de contacto del grupo está por confirmar. En cuanto se defina, el envío queda activo.
        </span>
      )}
    </form>
  );
}
