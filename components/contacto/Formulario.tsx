"use client";

/* Formulario de contacto. Es el mismo en la página de contacto y en el
   último CTA del inicio y de cada unidad: nombre, correo, teléfono
   (opcional) y mensaje.

   `origen` dice desde qué página llega la solicitud (por ejemplo, el
   nombre de la unidad) y viaja en el correo; no se le pregunta al
   visitante. La entrega la resuelve `enviarSolicitud` (lib/correo.ts),
   que pasa por /api/contacto y Brevo. */
import React from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { enviarSolicitud } from "@/lib/correo";

const CAMPOS = ["nombre", "correo", "telefono", "mensaje", "sitio"] as const;

type Estado = "listo" | "enviando" | "enviado" | "error";

export function Formulario({ origen = "Contacto" }: { origen?: string }) {
  const [estado, setEstado] = React.useState<Estado>("listo");
  const enviado = estado === "enviado";

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (estado === "enviando") return;

    const formulario = e.currentTarget;
    const datos = new FormData(formulario);
    const campos: Record<string, string> = { origen };
    for (const clave of CAMPOS) campos[clave] = String(datos.get(clave) ?? "").trim();

    setEstado("enviando");
    const ok = await enviarSolicitud(campos);
    if (ok) formulario.reset();
    setEstado(ok ? "enviado" : "error");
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
          Recibimos tu solicitud. Te contactamos pronto con la unidad del grupo que resuelve tu proyecto.
        </p>
        <Button variant="secondary" type="button" onClick={() => setEstado("listo")}>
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

      {/* Campo trampa contra bots: fuera de pantalla y fuera del tabulador. */}
      <input
        type="text"
        name="sitio"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: "absolute", left: "-10000px", width: 1, height: 1, opacity: 0 }}
      />

      <Button
        variant="primary"
        fullWidth
        disabled={estado === "enviando"}
      >
        {estado === "enviando" ? "Enviando…" : "Enviar solicitud"}
      </Button>

      {estado === "error" && (
        <span className="t-small" role="alert">
          No pudimos enviar tu solicitud. Inténtalo de nuevo en unos minutos.
        </span>
      )}
    </form>
  );
}
