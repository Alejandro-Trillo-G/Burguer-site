/** Caminho de um arquivo de `public/`, considerando o endereço base do site. */
export function asset(path: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
