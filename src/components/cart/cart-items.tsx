"use client";

import { Trash2Icon } from "lucide-react";
import { useState } from "react";

import { QuantityStepper } from "@/components/cart/quantity-stepper";
import { DonenessField } from "@/components/menu/doneness-field";
import { Button } from "@/components/ui/button";
import { DONENESS_OPTIONS } from "@/config/store";
import type { DetailedLine } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { useCartStore } from "@/store/cart-store";

export function CartItems({ lines }: { lines: DetailedLine[] }) {
  const setQuantity = useCartStore((state) => state.setQuantity);
  const remove = useCartStore((state) => state.remove);
  const add = useCartStore((state) => state.add);
  // Item que está recebendo mais um lanche e aguarda a escolha do ponto.
  const [askingKey, setAskingKey] = useState<string | null>(null);

  return (
    <ul>
      {lines.map((line) => {
        const doneness = DONENESS_OPTIONS.find((option) => option.value === line.doneness);
        const details = [
          doneness?.label,
          ...line.extras.map((extra) => extra.name),
          line.notes && `Obs.: ${line.notes}`,
        ].filter(Boolean);

        return (
          <li key={line.key} className="border-b border-border py-4">
            <div className="flex justify-between gap-4">
              <p className="font-semibold">{line.product.name}</p>
              <p className="shrink-0 font-semibold tabular-nums">{formatPrice(line.totalCents)}</p>
            </div>
            {details.length > 0 && (
              <p className="mt-1 break-words text-sm text-muted-foreground">{details.join(", ")}</p>
            )}
            <div className="mt-3 flex items-center justify-between">
              <QuantityStepper
                value={line.quantity}
                onChange={(quantity) => {
                  if (line.product.hasDoneness && quantity > line.quantity) setAskingKey(line.key);
                  else setQuantity(line.key, quantity);
                }}
                label={line.product.name}
              />
              <Button
                variant="ghost"
                size="sm"
                onClick={() => remove(line.key)}
                aria-label={`Remover ${line.product.name}`}
              >
                <Trash2Icon />
                Remover
              </Button>
            </div>
            {askingKey === line.key && (
              <div className="mt-3 rounded-md bg-muted p-3">
                <DonenessField
                  legend="Qual o ponto do novo lanche?"
                  value={undefined}
                  onChange={(doneness) => {
                    add({ productId: line.productId, quantity: 1, doneness, extraIds: line.extraIds, notes: line.notes });
                    setAskingKey(null);
                  }}
                />
                <Button variant="ghost" size="sm" className="mt-2" onClick={() => setAskingKey(null)}>
                  Cancelar
                </Button>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
