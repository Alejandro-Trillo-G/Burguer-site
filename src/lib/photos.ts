import { existsSync } from "node:fs";
import { join } from "node:path";

import { DEMO_PHOTOS } from "../data/demo-photos";
import { asset } from "./asset";

const EXTENSIONS = ["webp", "jpg", "jpeg", "png"];

/**
 * Procura uma foto em `public/fotos/<nome>.<extensão>` (somente durante a compilação).
 * Sem arquivo, usa a foto de demonstração; sem nenhuma, retorna `null` e o site
 * mostra um espaço marcado.
 */
export function getPhoto(name: string): string | null {
  const extension = EXTENSIONS.find((ext) => existsSync(join(process.cwd(), "public", "fotos", `${name}.${ext}`)));
  return extension ? asset(`/fotos/${name}.${extension}`) : (DEMO_PHOTOS[name] ?? null);
}
