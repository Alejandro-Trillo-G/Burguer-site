const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function formatPrice(cents: number): string {
  // O Intl usa espaço não separável; trocamos para um espaço comum.
  return currency.format(cents / 100).replace(/ /g, " ");
}

/** Converte "50", "50,00" ou "R$ 1.050,50" em centavos. Retorna `null` se inválido. */
export function parsePrice(input: string): number | null {
  const clean = input.replace(/R\$|\s/g, "");
  if (!/^(\d{1,3}(\.\d{3})+|\d+)(,\d{1,2})?$/.test(clean)) return null;
  const [reais, cents = ""] = clean.replace(/\./g, "").split(",");
  return Number(reais) * 100 + Number(cents.padEnd(2, "0"));
}
