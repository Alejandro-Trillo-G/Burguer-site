"use client";

import { MessageCircleIcon } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

interface Props {
  message: string;
  url: string | null;
  onBack: () => void;
  onFinish: () => void;
}

export function OrderReady({ message, url, onBack, onFinish }: Props) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
        <p role="status" className="font-semibold">
          {url
            ? "Falta um passo: aperte enviar na conversa do WhatsApp."
            : "O WhatsApp da loja ainda não está configurado. Copie o pedido para enviar manualmente."}
        </p>
        <pre className="mt-4 whitespace-pre-wrap break-words rounded-md bg-muted p-4 font-sans text-sm">
          {message}
        </pre>
      </div>
      <div className="space-y-3 border-t border-border p-6">
        {url && (
          <Button asChild size="lg" className="w-full">
            <a href={url} target="_blank" rel="noopener noreferrer">
              <MessageCircleIcon />
              Abrir o WhatsApp
            </a>
          </Button>
        )}
        <Button variant="outline" className="w-full" onClick={copy}>
          {copyStatus === "copied" ? "Pedido copiado" : "Copiar pedido"}
        </Button>
        {copyStatus === "failed" && (
          <p className="text-sm text-destructive">
            Não foi possível copiar. Selecione o texto acima e copie manualmente.
          </p>
        )}
        <div className="grid grid-cols-2 gap-3">
          <Button variant="ghost" onClick={onBack}>
            Corrigir pedido
          </Button>
          <Button variant="ghost" onClick={onFinish}>
            Já enviei, limpar
          </Button>
        </div>
      </div>
    </div>
  );
}
