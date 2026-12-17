/* Entrega de formularios.

   Todos los formularios del sitio envían su solicitud a /api/contacto,
   que la manda por Brevo al buzón del grupo (app/api/contacto/route.ts).
   Devuelve true si el servidor confirmó el envío. */

export async function enviarSolicitud(campos: Record<string, string>): Promise<boolean> {
  try {
    const respuesta = await fetch("/api/contacto", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(campos),
    });
    return respuesta.ok;
  } catch {
    return false;
  }
}
