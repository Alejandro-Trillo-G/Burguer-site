import { create } from "zustand";

import type { Product } from "@/types";

interface UiState {
  cartOpen: boolean;
  selectedProduct: Product | null;
  setCartOpen: (open: boolean) => void;
  selectProduct: (product: Product | null) => void;
}

export const useUiStore = create<UiState>()((set) => ({
  cartOpen: false,
  selectedProduct: null,
  setCartOpen: (cartOpen) => set({ cartOpen }),
  selectProduct: (selectedProduct) => set({ selectedProduct }),
}));
