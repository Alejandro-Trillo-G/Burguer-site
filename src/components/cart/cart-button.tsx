"use client";

import { ShoppingBagIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import { useUiStore } from "@/store/ui-store";

export function CartButton() {
  const { count } = useCart();
  const setCartOpen = useUiStore((state) => state.setCartOpen);

  return (
    <Button variant="accent" onClick={() => setCartOpen(true)} aria-label={`Abrir carrinho, ${count} ${count === 1 ? "item" : "itens"}`}>
      <ShoppingBagIcon />
      Carrinho
      {count > 0 && (
        <span className="grid min-w-5 place-items-center rounded-full bg-wine-deep px-1.5 text-xs leading-5 text-white">
          {count}
        </span>
      )}
    </Button>
  );
}
