"use client";

import { useState } from "react";

import { QuantityStepper } from "@/components/cart/quantity-stepper";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { RadioCard, RadioGroup } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { DONENESS_OPTIONS } from "@/config/store";
import { EXTRAS } from "@/data/menu";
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
  const preferred = useCartStore((state) => state.preferredDoneness);
  const [doneness, setDoneness] = useState<Doneness>(preferred);
  const [extraIds, setExtraIds] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [quantity, setQuantity] = useState(1);

  const extras = EXTRAS.filter((extra) => product.extraIds?.includes(extra.id));
  const unit =
    product.priceCents +
    extras.filter((e) => extraIds.includes(e.id)).reduce((sum, e) => sum + e.priceCents, 0);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    add({
      productId: product.id,
      quantity,
      doneness: product.hasDoneness ? doneness : undefined,
      extraIds,
      notes,
    });
    onDone();
  }

  return (
    <form onSubmit={handleSubmit} className="flex min-h-0 flex-col">
      <div className="border-b border-border p-6 pr-14">
        <DialogTitle>{product.name}</DialogTitle>
        <DialogDescription className="mt-1">{product.description}</DialogDescription>
      </div>

      <div className="min-h-0 space-y-6 overflow-y-auto p-6">
        {product.hasDoneness && (
          <fieldset>
            <legend className="mb-2 text-sm font-semibold">Ponto da carne</legend>
            <RadioGroup
              value={doneness}
              onValueChange={(value) => setDoneness(value as Doneness)}
              aria-label="Ponto da carne"
              className="grid-cols-3"
            >
              {DONENESS_OPTIONS.map((option) => (
                <RadioCard key={option.value} value={option.value} className="px-2 text-center">
                  {option.label}
                </RadioCard>
              ))}
            </RadioGroup>
          </fieldset>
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

      <div className="flex items-center gap-3 border-t border-border p-4 sm:px-6">
        <QuantityStepper value={quantity} onChange={setQuantity} label={product.name} />
        <Button type="submit" size="lg" className="flex-1">
          Adicionar {formatPrice(unit * quantity)}
        </Button>
      </div>
    </form>
  );
}
