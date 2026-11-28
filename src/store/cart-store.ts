import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { addLine, clampQuantity, type NewCartLine } from "@/lib/cart";
import type { CartLine, CustomerData } from "@/types";

const EMPTY_CUSTOMER: CustomerData = {
  name: "",
  method: "delivery",
  cep: "",
  city: "",
  street: "",
  number: "",
  neighborhood: "",
  complement: "",
  sauces: "",
  napkins: "",
  payment: "pix",
  changeFor: "",
  notes: "",
};

interface CartState {
  lines: CartLine[];
  customer: CustomerData;
  add: (line: NewCartLine) => void;
  setQuantity: (key: string, quantity: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  updateCustomer: (data: Partial<CustomerData>) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      customer: EMPTY_CUSTOMER,
      add: (line) => set((state) => ({ lines: addLine(state.lines, line) })),
      setQuantity: (key, quantity) =>
        set((state) => ({
          lines: state.lines.map((line) =>
            line.key === key ? { ...line, quantity: clampQuantity(quantity) } : line,
          ),
        })),
      remove: (key) => set((state) => ({ lines: state.lines.filter((line) => line.key !== key) })),
      // Respostas, observações e troco valem só para o pedido atual; o endereço é mantido.
      clear: () =>
        set((state) => ({
          lines: [],
          customer: { ...state.customer, sauces: "", napkins: "", changeFor: "", notes: "" },
        })),
      updateCustomer: (data) => set((state) => ({ customer: { ...state.customer, ...data } })),
    }),
    {
      name: "ao-ponto-cart",
      version: 2,
      // Carrinhos salvos na versão anterior ganham os campos novos.
      migrate: (saved) => {
        const state = saved as Pick<CartState, "lines" | "customer">;
        return { lines: state.lines, customer: { ...EMPTY_CUSTOMER, ...state.customer } } as CartState;
      },
      storage: createJSONStorage(() => localStorage),
      // A leitura do navegador acontece depois da primeira renderização (ver StoreHydration).
      skipHydration: true,
    },
  ),
);
