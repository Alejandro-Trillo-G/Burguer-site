"use client";

import { useEffect } from "react";

import { useCartStore } from "@/store/cart-store";

/** Restaura o carrinho salvo sem causar divergência entre servidor e navegador. */
export function StoreHydration() {
  useEffect(() => {
    void useCartStore.persist.rehydrate();
  }, []);

  return null;
}
