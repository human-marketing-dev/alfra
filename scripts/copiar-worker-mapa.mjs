// Copia el worker de MapLibre a public/ para que el navegador lo cargue
// desde el mismo origen. El bundler no lo empaqueta por su cuenta.
// Corre solo antes de `dev` y `build` (scripts predev / prebuild).
//
// Si falla, casi siempre es porque las dependencias no están instaladas
// o están desactualizadas (p. ej. después de un `git pull`): `npm ci`.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";

const paquete = "node_modules/maplibre-gl";
const origen = `${paquete}/dist/maplibre-gl-worker.mjs`;
const destino = "public/vendor/maplibre-gl-worker.mjs";

if (!existsSync(origen)) {
  const esperada = JSON.parse(readFileSync("package.json", "utf8")).dependencies?.["maplibre-gl"];
  const instalada = existsSync(`${paquete}/package.json`)
    ? JSON.parse(readFileSync(`${paquete}/package.json`, "utf8")).version
    : null;
  console.error(
    `\nNo se encontró ${origen}.\n` +
      (instalada
        ? `maplibre-gl instalado: ${instalada}; package.json pide ${esperada}.\n`
        : `maplibre-gl no está instalado (package.json pide ${esperada}).\n`) +
      "Instala las dependencias del lockfile y vuelve a correr el build:\n\n  npm ci && npm run build\n",
  );
  process.exit(1);
}

mkdirSync("public/vendor", { recursive: true });
copyFileSync(origen, destino);
