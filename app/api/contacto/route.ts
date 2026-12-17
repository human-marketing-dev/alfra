/* Envío de solicitudes de contacto por Brevo (API transaccional).

   Todos los formularios del sitio llegan aquí (lib/correo.ts). La API key
   vive solo en el servidor (.env.local, sin prefijo NEXT_PUBLIC_):
   - BREVO_API_KEY       key de Brevo (xkeysib-…)
   - BREVO_SENDER_EMAIL  remitente verificado en Brevo
   - CONTACT_TO_EMAIL    buzón que recibe las solicitudes
   El visitante queda como «Responder a», así que basta con contestar. */

const DESTINO_POR_DEFECTO = "info@alfragrupoinmobiliario.com";
const CORREO_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function texto(valor: unknown, max: number): string {
  return typeof valor === "string" ? valor.trim().slice(0, max) : "";
}

function escapar(valor: string): string {
  return valor
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(request: Request) {
  const apiKey = process.env.BREVO_API_KEY;
  const remitente = process.env.BREVO_SENDER_EMAIL;
  const destino = process.env.CONTACT_TO_EMAIL || DESTINO_POR_DEFECTO;

  if (!apiKey || !remitente) {
    console.error("Contacto: faltan BREVO_API_KEY o BREVO_SENDER_EMAIL en el entorno.");
    return Response.json({ ok: false, error: "configuracion" }, { status: 500 });
  }

  let datos: Record<string, unknown>;
  try {
    datos = await request.json();
  } catch {
    return Response.json({ ok: false, error: "datos" }, { status: 400 });
  }

  // Campo trampa: los bots lo llenan, las personas no lo ven.
  if (texto(datos.sitio, 200)) return Response.json({ ok: true });

  const nombre = texto(datos.nombre, 120);
  const correo = texto(datos.correo, 200);
  const telefono = texto(datos.telefono, 40);
  const mensaje = texto(datos.mensaje, 5000);
  const origen = texto(datos.origen, 120) || "Contacto";

  if (!nombre || !mensaje || !CORREO_VALIDO.test(correo)) {
    return Response.json({ ok: false, error: "datos" }, { status: 400 });
  }

  const campos: Array<[string, string]> = [
    ["Nombre", nombre],
    ["Correo", correo],
    ["Teléfono", telefono || "—"],
    ["Página", origen],
    ["Mensaje", mensaje],
  ];

  const html = campos
    .map(([etiqueta, valor]) => `<p><strong>${etiqueta}:</strong><br>${escapar(valor).replace(/\n/g, "<br>")}</p>`)
    .join("");
  const textContent = campos.map(([etiqueta, valor]) => `${etiqueta}: ${valor}`).join("\n");

  const respuesta = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": apiKey,
      "content-type": "application/json",
      accept: "application/json",
    },
    body: JSON.stringify({
      sender: { email: remitente, name: "Sitio ALFRA" },
      to: [{ email: destino }],
      replyTo: { email: correo, name: nombre },
      subject: `Nueva solicitud (${origen}) — ${nombre}`,
      htmlContent: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5">${html}</div>`,
      textContent,
    }),
  }).catch((error: unknown) => {
    console.error("Contacto: no se pudo conectar con Brevo.", error);
    return null;
  });

  if (!respuesta?.ok) {
    if (respuesta) console.error("Contacto: Brevo respondió", respuesta.status, await respuesta.text());
    return Response.json({ ok: false, error: "envio" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
