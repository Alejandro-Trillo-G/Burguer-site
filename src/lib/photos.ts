import { existsSync } from "node:fs";
import { join } from "node:path";

const EXTENSIONS = ["webp", "jpg", "jpeg", "png"];

/**
 * Procura uma foto em `public/fotos/<nome>.<extensão>` (somente no servidor).
 * Retorna `null` enquanto o arquivo não existir, e o site mostra um espaço marcado.
 */
export function getPhoto(name: string): string | null {
  const extension = EXTENSIONS.find((ext) => existsSync(join(process.cwd(), "public", "fotos", `${name}.${ext}`)));
  return extension ? `/fotos/${name}.${extension}` : null;
}
