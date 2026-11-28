import type { CustomerData } from "../types";
import { formatPrice, parsePrice } from "./format";

export type FormErrors = Partial<Record<keyof CustomerData, string>>;

export function validateCustomer(data: CustomerData, totalCents: number): FormErrors {
  const errors: FormErrors = {};

  if (data.name.trim().length < 2) errors.name = "Informe seu nome.";

  if (data.method === "delivery") {
    if (!data.street.trim()) errors.street = "Informe a rua.";
    if (!data.number.trim()) errors.number = "Informe o número ou s/n.";
    if (!data.neighborhood.trim()) errors.neighborhood = "Informe o bairro.";
  }

  if (!data.sauces) errors.sauces = "Responda sim ou não.";
  if (!data.napkins) errors.napkins = "Responda sim ou não.";

  if (data.payment === "cash" && data.changeFor.trim()) {
    const change = parsePrice(data.changeFor);
    if (change === null) errors.changeFor = "Digite um valor, por exemplo 100,00.";
    else if (change < totalCents) {
      errors.changeFor = `O valor precisa ser de pelo menos ${formatPrice(totalCents)}.`;
    }
  }

  return errors;
}
