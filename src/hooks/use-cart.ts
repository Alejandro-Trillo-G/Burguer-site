"use client";

import { useMemo } from "react";

import { detailLines, itemCount, subtotalCents } from "@/lib/cart";
import { useCartStore } from "@/store/cart-store";

export function useCart() {
  const raw = useCartStore((state) => state.lines);

  return useMemo(() => {
    const lines = detailLines(raw);
    return { lines, count: itemCount(lines), subtotal: subtotalCents(lines) };
  }, [raw]);
}
