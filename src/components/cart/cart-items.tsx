"use client";

import { Trash2Icon } from "lucide-react";

import { QuantityStepper } from "@/components/cart/quantity-stepper";
import { Button } from "@/components/ui/button";
import { DONENESS_OPTIONS } from "@/config/store";
import type { DetailedLine } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { useCartStore } from "@/store/cart-store";

export function CartItems({ lines }: { lines: DetailedLine[] }) {
  const setQuantity = useCartStore((state) => state.setQuantity);
  const remove = useCartStore((state) => state.remove);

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
                onChange={(quantity) => setQuantity(line.key, quantity)}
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
          </li>
        );
      })}
    </ul>
  );
}
