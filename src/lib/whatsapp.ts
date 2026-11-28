import { DONENESS_OPTIONS, PAYMENT_LABELS, STORE } from "../config/store";
import type { CustomerData } from "../types";
import { subtotalCents, type DetailedLine } from "./cart";
import { formatPrice, parsePrice } from "./format";

/** Remove quebras de linha e marcadores do WhatsApp do texto digitado pelo cliente. */
export function sanitize(text: string): string {
  return text.replace(/[*_~`]/g, "").replace(/\s+/g, " ").trim();
}

export function buildOrderMessage(
  lines: DetailedLine[],
  customer: CustomerData,
  deliveryFeeCents: number | null = STORE.deliveryFeeCents,
): string {
  const isDelivery = customer.method === "delivery";
  const subtotal = subtotalCents(lines);
  const fee = isDelivery ? deliveryFeeCents : 0;

  const items = lines.flatMap((line) => {
    const details = [`*${line.quantity}x ${line.product.name}* — ${formatPrice(line.totalCents)}`];
    const doneness = DONENESS_OPTIONS.find((option) => option.value === line.doneness);
    if (doneness) details.push(`   Ponto: ${doneness.label}`);
    if (line.extras.length) details.push(`   Adicionais: ${line.extras.map((e) => e.name).join(", ")}`);
    if (line.notes) details.push(`   Obs.: ${sanitize(line.notes)}`);
    return details;
  });

  const totals = [`Subtotal: ${formatPrice(subtotal)}`];
  if (isDelivery) {
    totals.push(`Taxa de entrega: ${fee === null ? "a confirmar" : formatPrice(fee)}`);
  }
  totals.push(
    fee === null
      ? `*Total: ${formatPrice(subtotal)} + taxa de entrega*`
      : `*Total: ${formatPrice(subtotal + fee)}*`,
  );

  const delivery = isDelivery
    ? [
        "*Entrega*",
        `${sanitize(customer.street)}, ${sanitize(customer.number)} - ${sanitize(customer.neighborhood)}`,
        ...(sanitize(customer.complement) ? [`Complemento: ${sanitize(customer.complement)}`] : []),
        ...(sanitize(customer.city) ? [`Cidade: ${sanitize(customer.city)}`] : []),
        ...(customer.cep ? [`CEP: ${sanitize(customer.cep)}`] : []),
      ]
    : ["*Retirada no balcão*"];

  const payment = [`Pagamento: ${PAYMENT_LABELS[customer.payment]}`];
  if (customer.payment === "cash") {
    const change = parsePrice(customer.changeFor);
    payment.push(change === null ? "Sem troco" : `Troco para ${formatPrice(change)}`);
  }

  const yesNo = (value: CustomerData["sauces"]) => (value === "yes" ? "Sim" : "Não");
  const extrasAsked = [
    `Sachês de molhos: ${yesNo(customer.sauces)}`,
    `Guardanapos: ${yesNo(customer.napkins)}`,
  ];

  return [
    `*Novo pedido — ${STORE.name}*`,
    `Cliente: ${sanitize(customer.name)}`,
    "",
    ...items,
    "",
    ...totals,
    "",
    ...delivery,
    "",
    ...extrasAsked,
    "",
    ...payment,
    ...(sanitize(customer.notes) ? ["", `Observações: ${sanitize(customer.notes)}`] : []),
  ].join("\n");
}

/** Retorna `null` enquanto o número da loja não estiver configurado corretamente. */
export function buildWhatsAppUrl(message: string, phone: string = STORE.whatsappNumber): string | null {
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
