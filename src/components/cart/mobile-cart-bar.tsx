"use client";

import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import { formatPrice } from "@/lib/format";
import { useUiStore } from "@/store/ui-store";

export function MobileCartBar() {
  const { count, subtotal } = useCart();
  const setCartOpen = useUiStore((state) => state.setCartOpen);

  if (count === 0) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card p-3 md:hidden">
      <Button size="lg" className="w-full justify-between" onClick={() => setCartOpen(true)}>
        <span>
          Ver carrinho ({count} {count === 1 ? "item" : "itens"})
        </span>
        <span className="tabular-nums">{formatPrice(subtotal)}</span>
      </Button>
    </div>
  );
}
