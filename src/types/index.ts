export type Doneness = "mal-passado" | "ao-ponto" | "bem-passado";

export type FulfillmentMethod = "delivery" | "pickup";

export type PaymentMethod = "pix" | "credit" | "debit" | "cash";

export interface Category {
  id: string;
  name: string;
  description: string;
}

export interface Extra {
  id: string;
  name: string;
  priceCents: number;
}

export interface Product {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  /** Valores sempre em centavos para evitar erros de arredondamento. */
  priceCents: number;
  /** Mostra a escolha do ponto da carne. */
  hasDoneness?: boolean;
  extraIds?: string[];
  highlight?: boolean;
}

export interface CartLine {
  /** Identifica a combinação produto + ponto + adicionais + observação. */
  key: string;
  productId: string;
  quantity: number;
  doneness?: Doneness;
  extraIds: string[];
  notes: string;
}

export interface CustomerData {
  name: string;
  method: FulfillmentMethod;
  street: string;
  number: string;
  neighborhood: string;
  complement: string;
  payment: PaymentMethod;
  /** Texto digitado pelo cliente; vazio quando não precisa de troco. */
  changeFor: string;
  notes: string;
}
