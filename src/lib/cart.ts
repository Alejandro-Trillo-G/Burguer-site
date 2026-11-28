import { EXTRAS, PRODUCTS } from "../data/menu";
import type { CartLine, Doneness, Extra, Product } from "../types";

export const MAX_QUANTITY = 20;

export type NewCartLine = Omit<CartLine, "key">;

export interface DetailedLine extends CartLine {
  product: Product;
  extras: Extra[];
  unitCents: number;
  totalCents: number;
}

export function lineKey(line: NewCartLine): string {
  return JSON.stringify([
    line.productId,
    line.doneness ?? "",
    [...line.extraIds].sort(),
    line.notes.trim().toLowerCase(),
  ]);
}

export function clampQuantity(quantity: number): number {
  return Math.min(MAX_QUANTITY, Math.max(1, Math.trunc(quantity) || 1));
}

/** Soma a quantidade quando a mesma combinação já está no carrinho. */
export function addLine(lines: CartLine[], input: NewCartLine): CartLine[] {
  const key = lineKey(input);
  const existing = lines.find((line) => line.key === key);

  if (existing) {
    return lines.map((line) =>
      line.key === key ? { ...line, quantity: clampQuantity(line.quantity + input.quantity) } : line,
    );
  }

  return [...lines, { ...input, notes: input.notes.trim(), quantity: clampQuantity(input.quantity), key }];
}

/**
 * Preços são sempre recalculados a partir do cardápio: um carrinho antigo salvo
 * no navegador nunca envia valores desatualizados nem produtos removidos.
 */
export function detailLines(lines: CartLine[]): DetailedLine[] {
  return lines.flatMap((line) => {
    const product = PRODUCTS.find((item) => item.id === line.productId);
    if (!product) return [];

    const extras = EXTRAS.filter(
      (extra) => line.extraIds.includes(extra.id) && product.extraIds?.includes(extra.id),
    );
    const unitCents = product.priceCents + extras.reduce((sum, extra) => sum + extra.priceCents, 0);

    return [{ ...line, product, extras, unitCents, totalCents: unitCents * line.quantity }];
  });
}

export function subtotalCents(lines: DetailedLine[]): number {
  return lines.reduce((sum, line) => sum + line.totalCents, 0);
}

export function itemCount(lines: DetailedLine[]): number {
  return lines.reduce((sum, line) => sum + line.quantity, 0);
}

export function hasDrink(lines: DetailedLine[]): boolean {
  return lines.some((line) => line.product.categoryId === "bebidas" || line.product.includesDrink);
}

/**
 * Transforma a escolha da janela do produto em itens do carrinho. Quando há ponto
 * da carne, cada lanche leva o seu; lanches iguais são agrupados por `addLine`.
 */
export function unitLines(input: Omit<NewCartLine, "doneness">, doneness: Doneness[]): NewCartLine[] {
  return doneness.map((point) => ({ ...input, quantity: 1, doneness: point }));
}
