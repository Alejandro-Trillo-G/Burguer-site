"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PRODUCTS } from "@/data/menu";
import { useCart } from "@/hooks/use-cart";
import { hasDrink } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { useCartStore } from "@/store/cart-store";

const DRINKS = PRODUCTS.filter((product) => product.categoryId === "bebidas");

export function DrinkOffer({ onBack, onContinue }: { onBack: () => void; onContinue: () => void }) {
  const add = useCartStore((state) => state.add);
  const { lines } = useCart();
  const [notes, setNotes] = useState<Record<string, string>>({});

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
        <p className="font-semibold">Você ainda não escolheu nenhuma bebida. Quer adicionar?</p>
        <ul className="mt-2">
          {DRINKS.map((drink) => {
            const quantity = lines
              .filter((line) => line.productId === drink.id)
              .reduce((sum, line) => sum + line.quantity, 0);

            return (
              <li key={drink.id} className="border-b border-border py-4">
                <div className="flex justify-between gap-4">
                  <p className="font-semibold">{drink.name}</p>
                  <p className="shrink-0 tabular-nums">{formatPrice(drink.priceCents)}</p>
                </div>
                <div className="mt-2 flex gap-2">
                  <Input
                    aria-label={`Sabor ou observação: ${drink.name}`}
                    placeholder="Sabor ou observação"
                    maxLength={60}
                    value={notes[drink.id] ?? ""}
                    onChange={(event) => setNotes({ ...notes, [drink.id]: event.target.value })}
                  />
                  <Button
                    aria-label={`Adicionar ${drink.name}`}
                    onClick={() => add({ productId: drink.id, quantity: 1, extraIds: [], notes: notes[drink.id] ?? "" })}
                  >
                    Adicionar
                  </Button>
                </div>
                {quantity > 0 && (
                  <p role="status" className="mt-2 text-sm font-semibold text-primary">
                    {quantity} no carrinho
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </div>
      <div className="space-y-3 border-t border-border p-6">
        <Button size="lg" className="w-full" onClick={onContinue}>
          {hasDrink(lines) ? "Continuar" : "Não, obrigado. Continuar"}
        </Button>
        <Button variant="ghost" className="w-full" onClick={onBack}>
          Voltar ao carrinho
        </Button>
      </div>
    </div>
  );
}
