import type { Doneness, PaymentMethod } from "../types";

/** Dados da loja. Este é o primeiro arquivo a revisar antes de publicar. */
export const STORE = {
  name: "Ao Ponto",
  fullName: "Ao Ponto Hamburgueria Gourmet",
  city: "Sete Lagoas",
  state: "MG",
  address: "Rua Francisco de Oliveira, 127 - Esperança",
  instagram: "aopontohamburgueriagourmet",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  deliveryTime: "35 a 60 min",
  pickupTime: "cerca de 50 min",
  /** Em centavos. `null` mostra "a confirmar" no site e na mensagem. */
  deliveryFeeCents: null as number | null,
  /** Mude para `false` depois de colocar o cardápio e os preços reais. */
  menuIsSample: true,
};

export const DONENESS_OPTIONS: { value: Doneness; label: string; hint: string }[] = [
  { value: "mal-passado", label: "Mal passado", hint: "Centro vermelho e bem suculento" },
  { value: "ao-ponto", label: "Ao ponto", hint: "Centro rosado, o equilíbrio da casa" },
  { value: "bem-passado", label: "Bem passado", hint: "Sem rosado, sabor mais tostado" },
];

export const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  pix: "Pix",
  credit: "Cartão de crédito",
  debit: "Cartão de débito",
  cash: "Dinheiro",
};
