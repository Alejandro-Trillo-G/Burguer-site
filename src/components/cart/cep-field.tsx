"use client";

import { useRef, useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { STORE } from "@/config/store";
import { cepDigits, fetchAddress, formatCep } from "@/lib/cep";
import { useCartStore } from "@/store/cart-store";

type Status = "idle" | "loading" | "found" | "missing" | "failed";

const MESSAGES: Record<Status, string> = {
  idle: "Digite o CEP para preencher o endereço.",
  loading: "Buscando endereço…",
  found: "Endereço encontrado. Confira e informe o número.",
  missing: "CEP não encontrado. Preencha o endereço abaixo.",
  failed: "Não foi possível buscar agora. Preencha o endereço abaixo.",
};

export function CepField() {
  const cep = useCartStore((state) => state.customer.cep);
  const city = useCartStore((state) => state.customer.city);
  const update = useCartStore((state) => state.updateCustomer);
  const [status, setStatus] = useState<Status>("idle");
  const request = useRef<AbortController | null>(null);

  async function handleChange(value: string) {
    const next = formatCep(value);
    if (next === cep) return;

    request.current?.abort();
    update({ cep: next, city: "" });
    if (cepDigits(next).length < 8) return setStatus("idle");

    const controller = new AbortController();
    request.current = controller;
    const timeout = setTimeout(() => controller.abort(), 8000);
    setStatus("loading");

    try {
      const address = await fetchAddress(next, controller.signal);
      if (request.current !== controller) return;
      if (address) update(address);
      setStatus(address ? "found" : "missing");
    } catch {
      if (request.current === controller) setStatus("failed");
    } finally {
      clearTimeout(timeout);
    }
  }

  return (
    <div className="grid gap-2">
      <Label htmlFor="cep">CEP (opcional)</Label>
      <Input
        id="cep"
        name="cep"
        inputMode="numeric"
        autoComplete="postal-code"
        placeholder="00000-000"
        value={cep}
        onChange={(event) => handleChange(event.target.value)}
        aria-describedby="cep-status"
      />
      <p id="cep-status" role="status" className="text-sm text-muted-foreground">
        {MESSAGES[status]}
      </p>
      {city && city !== STORE.city && (
        <p className="text-sm text-destructive">
          Este CEP é de {city}. Confirme com a loja se há entrega nessa cidade.
        </p>
      )}
    </div>
  );
}
