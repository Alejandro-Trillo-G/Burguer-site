import { STORE } from "@/config/store";
import { formatPrice } from "@/lib/format";
import type { FulfillmentMethod } from "@/types";

export function OrderTotals({ subtotal, method }: { subtotal: number; method: FulfillmentMethod }) {
  const fee = method === "delivery" ? STORE.deliveryFeeCents : 0;

  return (
    <dl className="space-y-1 text-sm">
      <div className="flex justify-between">
        <dt>Subtotal</dt>
        <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
      </div>
      {method === "delivery" && (
        <div className="flex justify-between">
          <dt>Taxa de entrega</dt>
          <dd className="tabular-nums">{fee === null ? "a confirmar" : formatPrice(fee)}</dd>
        </div>
      )}
      <div className="flex justify-between pt-1 text-lg font-bold">
        <dt>Total</dt>
        <dd className="tabular-nums">
          {formatPrice(subtotal + (fee ?? 0))}
          {fee === null && <span className="text-sm font-medium"> + entrega</span>}
        </dd>
      </div>
    </dl>
  );
}
