"use client";

import { useState } from "react";

import { CartItems } from "@/components/cart/cart-items";
import { CheckoutForm } from "@/components/cart/checkout-form";
import { DrinkOffer } from "@/components/cart/drink-offer";
import { OrderReady } from "@/components/cart/order-ready";
import { OrderTotals } from "@/components/cart/order-totals";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { useCart } from "@/hooks/use-cart";
import { hasDrink } from "@/lib/cart";
import { useCartStore } from "@/store/cart-store";
import { useUiStore } from "@/store/ui-store";

type Step =
  | { name: "cart" }
  | { name: "drink" }
  | { name: "checkout" }
  | { name: "ready"; message: string; url: string | null };

const TITLES = { cart: "Seu carrinho", drink: "Quer uma bebida?", checkout: "Finalizar pedido", ready: "Pedido pronto" };

export function CartSheet() {
  const open = useUiStore((state) => state.cartOpen);
  const setOpen = useUiStore((state) => state.setCartOpen);
  const method = useCartStore((state) => state.customer.method);
  const clear = useCartStore((state) => state.clear);
  const { lines, subtotal } = useCart();
  const [step, setStep] = useState<Step>({ name: "cart" });

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (!next) setStep({ name: "cart" });
  }

  const current: Step = lines.length === 0 ? { name: "cart" } : step;

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetContent>
        <div className="border-b border-border px-6 py-5 pr-14">
          <SheetTitle>{TITLES[current.name]}</SheetTitle>
          <SheetDescription>O pedido é confirmado pela loja no WhatsApp.</SheetDescription>
        </div>

        {current.name === "cart" &&
          (lines.length === 0 ? (
            <div className="grid flex-1 place-content-center justify-items-center gap-4 p-6 text-center">
              <p className="font-display text-2xl font-bold">Seu carrinho está vazio</p>
              <p className="max-w-xs text-muted-foreground">Escolha um item do cardápio para começar.</p>
              <Button asChild onClick={() => handleOpenChange(false)}>
                <a href="#cardapio">Ver cardápio</a>
              </Button>
            </div>
          ) : (
            <>
              <div className="min-h-0 flex-1 overflow-y-auto px-6">
                <CartItems lines={lines} />
              </div>
              <div className="space-y-3 border-t border-border p-6">
                <OrderTotals subtotal={subtotal} method={method} />
                <Button size="lg" className="w-full" onClick={() => setStep(hasDrink(lines) ? { name: "checkout" } : { name: "drink" })}>
                  Finalizar pedido
                </Button>
                <Button variant="ghost" className="w-full" onClick={() => handleOpenChange(false)}>
                  Adicionar mais itens
                </Button>
              </div>
            </>
          ))}

        {current.name === "drink" && (
          <DrinkOffer onBack={() => setStep({ name: "cart" })} onContinue={() => setStep({ name: "checkout" })} />
        )}

        {current.name === "checkout" && (
          <CheckoutForm
            onBack={() => setStep({ name: "cart" })}
            onReady={(order) => setStep({ name: "ready", ...order })}
          />
        )}

        {current.name === "ready" && (
          <OrderReady
            message={current.message}
            url={current.url}
            onBack={() => setStep({ name: "cart" })}
            onFinish={() => {
              clear();
              handleOpenChange(false);
            }}
          />
        )}
      </SheetContent>
    </Sheet>
  );
}
