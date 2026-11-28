import type { NextConfig } from "next";

// Vazio na raiz de um domínio; "/nome-do-repositorio" no GitHub Pages.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Gera HTML, CSS e JavaScript prontos na pasta `out/`.
  output: "export",
  basePath,
  trailingSlash: true,
  // Não há servidor para redimensionar imagens: os arquivos são publicados como estão.
  images: { unoptimized: true },
};

export default nextConfig;
