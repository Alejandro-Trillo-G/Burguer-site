"use client";

import { useState } from "react";

import { QuantityStepper } from "@/components/cart/quantity-stepper";
import { DonenessField } from "@/components/menu/doneness-field";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { EXTRAS } from "@/data/menu";
import { unitLines } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { useCartStore } from "@/store/cart-store";
import { useUiStore } from "@/store/ui-store";
import type { Doneness, Product } from "@/types";

export function ProductDialog() {
  const product = useUiStore((state) => state.selectedProduct);
  const selectProduct = useUiStore((state) => state.selectProduct);

  return (
    <Dialog open={product !== null} onOpenChange={(open) => !open && selectProduct(null)}>
      {product && (
        <DialogContent>
          {/* A `key` reinicia o formulário a cada produto aberto. */}
          <ProductForm key={product.id} product={product} onDone={() => selectProduct(null)} />
        </DialogContent>
      )}
    </Dialog>
  );
}

function ProductForm({ product, onDone }: { product: Product; onDone: () => void }) {
  const add = useCartStore((state) => state.add);
  const setCartOpen = useUiStore((state) => state.setCartOpen);
  // Um ponto por lanche, sem opção pré-marcada.
  const [points, setPoints] = useState<(Doneness | undefined)[]>([]);
  const [showErrors, setShowErrors] = useState(false);
  const [extraIds, setExtraIds] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [quantity, setQuantity] = useState(1);

  const extras = EXTRAS.filter((extra) => product.extraIds?.includes(extra.id));
  const unit =
    product.priceCents +
    extras.filter((e) => extraIds.includes(e.id)).reduce((sum, e) => sum + e.priceCents, 0);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const input = { productId: product.id, quantity, extraIds, notes };

    if (product.hasDoneness) {
      const chosen = Array.from({ length: quantity }, (_, index) => points[index]);
      if (!chosen.every((point): point is Doneness => point !== undefined)) {
        setShowErrors(true);
        const field = event.currentTarget.querySelector(`[data-unit="${chosen.indexOf(undefined)}"]`);
        field?.scrollIntoView({ block: "center" });
        field?.querySelector("button")?.focus({ preventScroll: true });
        return;
      }
      unitLines(input, chosen).forEach(add);
    } else {
      add(input);
    }
    onDone();
    // Mostra o carrinho para o cliente ver o item e finalizar o pedido.
    setCartOpen(true);
  }

  const missingPoint =
    showErrors && product.hasDoneness && Array.from({ length: quantity }, (_, i) => points[i]).includes(undefined);

  return (
    <form onSubmit={handleSubmit} className="flex min-h-0 flex-col">
      <div className="border-b border-border p-6 pr-14">
        <DialogTitle>{product.name}</DialogTitle>
        <DialogDescription className="mt-1">{product.description}</DialogDescription>
      </div>

      <div className="min-h-0 space-y-6 overflow-y-auto p-6">
        {product.hasDoneness &&
          Array.from({ length: quantity }, (_, index) => (
            <div key={index} data-unit={index}>
              <DonenessField
                legend={quantity > 1 ? `Ponto da carne do lanche ${index + 1}` : "Ponto da carne"}
                value={points[index]}
                error={showErrors && !points[index]}
                onChange={(value) =>
                  setPoints((current) => {
                    const next = [...current];
                    next[index] = value;
                    return next;
                  })
                }
              />
            </div>
          ))}

        {product.hasDoneness && quantity > 1 && (
          <p className="text-sm text-muted-foreground">Adicionais e observação valem para todos os lanches acima.</p>
        )}

        {extras.length > 0 && (
          <fieldset>
            <legend className="mb-1 text-sm font-semibold">Adicionais</legend>
            {extras.map((extra) => (
              <label
                key={extra.id}
                className="flex cursor-pointer items-center gap-3 border-b border-border py-3 text-sm last:border-0"
              >
                <Checkbox
                  checked={extraIds.includes(extra.id)}
                  onCheckedChange={(checked) =>
                    setExtraIds((ids) =>
                      checked === true ? [...ids, extra.id] : ids.filter((id) => id !== extra.id),
                    )
                  }
                />
                <span className="flex-1">{extra.name}</span>
                <span className="tabular-nums text-muted-foreground">+ {formatPrice(extra.priceCents)}</span>
              </label>
            ))}
          </fieldset>
        )}

        <div className="grid gap-2">
          <Label htmlFor="item-notes">Observação</Label>
          <Textarea
            id="item-notes"
            maxLength={140}
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Ex.: sem cebola"
          />
        </div>
      </div>

      <div className="border-t border-border p-4 sm:px-6">
        {missingPoint && (
          <p role="alert" className="mb-3 text-sm font-semibold text-destructive">
            Escolha o ponto da carne para adicionar ao carrinho.
          </p>
        )}
        <div className="flex items-center gap-3">
          <QuantityStepper value={quantity} onChange={setQuantity} label={product.name} />
          <Button type="submit" size="lg" className="flex-1">
            Adicionar {formatPrice(unit * quantity)}
          </Button>
        </div>
      </div>
    </form>
  );
}
