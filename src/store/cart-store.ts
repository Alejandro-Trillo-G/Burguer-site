import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { addLine, clampQuantity, type NewCartLine } from "@/lib/cart";
import type { CartLine, CustomerData, Doneness } from "@/types";

const EMPTY_CUSTOMER: CustomerData = {
  name: "",
  method: "delivery",
  street: "",
  number: "",
  neighborhood: "",
  complement: "",
  payment: "pix",
  changeFor: "",
  notes: "",
};

interface CartState {
  lines: CartLine[];
  customer: CustomerData;
  preferredDoneness: Doneness;
  add: (line: NewCartLine) => void;
  setQuantity: (key: string, quantity: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  updateCustomer: (data: Partial<CustomerData>) => void;
  setPreferredDoneness: (doneness: Doneness) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      customer: EMPTY_CUSTOMER,
      preferredDoneness: "ao-ponto",
      add: (line) => set((state) => ({ lines: addLine(state.lines, line) })),
      setQuantity: (key, quantity) =>
        set((state) => ({
          lines: state.lines.map((line) =>
            line.key === key ? { ...line, quantity: clampQuantity(quantity) } : line,
          ),
        })),
      remove: (key) => set((state) => ({ lines: state.lines.filter((line) => line.key !== key) })),
      // Observações e troco valem só para o pedido atual; o endereço é mantido.
      clear: () =>
        set((state) => ({ lines: [], customer: { ...state.customer, changeFor: "", notes: "" } })),
      updateCustomer: (data) => set((state) => ({ customer: { ...state.customer, ...data } })),
      setPreferredDoneness: (preferredDoneness) => set({ preferredDoneness }),
    }),
    {
      name: "ao-ponto-cart",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      // A leitura do navegador acontece depois da primeira renderização (ver StoreHydration).
      skipHydration: true,
    },
  ),
);
