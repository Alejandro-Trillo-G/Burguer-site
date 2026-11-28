import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-content-center justify-items-center gap-4 p-6 text-center">
      <h1 className="font-display text-4xl font-bold">Página não encontrada</h1>
      <p className="text-muted-foreground">O endereço pode ter mudado. O cardápio está na página inicial.</p>
      <Button asChild>
        <Link href="/">Voltar ao início</Link>
      </Button>
    </main>
  );
}
