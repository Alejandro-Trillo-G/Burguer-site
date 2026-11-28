"use client";

import { MessageCircleIcon } from "lucide-react";
import { useState } from "react";

import { CepField } from "@/components/cart/cep-field";
import { OrderTotals } from "@/components/cart/order-totals";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioCard, RadioGroup } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { PAYMENT_LABELS, STORE } from "@/config/store";
import { useCart } from "@/hooks/use-cart";
import { validateCustomer, type FormErrors } from "@/lib/validation";
import { buildOrderMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { useCartStore } from "@/store/cart-store";
import type { CustomerData, FulfillmentMethod, PaymentMethod, YesNo } from "@/types";

interface Props {
  onBack: () => void;
  onReady: (order: { message: string; url: string | null }) => void;
}

export function CheckoutForm({ onBack, onReady }: Props) {
  const { lines, subtotal } = useCart();
  const customer = useCartStore((state) => state.customer);
  const update = useCartStore((state) => state.updateCustomer);
  const [errors, setErrors] = useState<FormErrors>({});

  const fee = customer.method === "delivery" ? (STORE.deliveryFeeCents ?? 0) : 0;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const found = validateCustomer(customer, subtotal + fee);
    setErrors(found);

    const invalid = Object.keys(found);
    if (invalid.length > 0) {
      // O seletor combinado devolve o primeiro campo com erro na ordem da tela.
      form
        .querySelector<HTMLElement>(
          invalid.map((key) => `input[name="${key}"], [data-field="${key}"] button`).join(", "),
        )
        ?.focus();
      return;
    }

    const message = buildOrderMessage(lines, customer);
    const url = buildWhatsAppUrl(message);
    // Precisa acontecer direto no clique para o navegador não bloquear a nova aba.
    if (url) window.open(url, "_blank", "noopener,noreferrer");
    onReady({ message, url });
  }

  const field = (name: keyof CustomerData, label: string, props: React.ComponentProps<"input"> = {}) => (
    <div className="grid content-start gap-2">
      <Label htmlFor={name}>{label}</Label>
      <Input
        id={name}
        name={name}
        value={customer[name]}
        onChange={(event) => {
          update({ [name]: event.target.value } as Partial<CustomerData>);
          setErrors((current) => ({ ...current, [name]: undefined }));
        }}
        aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `${name}-error` : undefined}
        maxLength={80}
        {...props}
      />
      {errors[name] && (
        <p id={`${name}-error`} className="text-sm text-destructive">
          {errors[name]}
        </p>
      )}
    </div>
  );

  const yesNo = (name: "sauces" | "napkins", question: string) => (
    <fieldset data-field={name}>
      <legend className="mb-2 text-sm font-semibold">{question}</legend>
      <RadioGroup
        value={customer[name]}
        onValueChange={(value) => {
          update({ [name]: value as YesNo });
          setErrors((current) => ({ ...current, [name]: undefined }));
        }}
        aria-label={question}
        aria-required="true"
        className="grid-cols-2"
      >
        <RadioCard value="yes">Sim</RadioCard>
        <RadioCard value="no">Não</RadioCard>
      </RadioGroup>
      {errors[name] && <p className="mt-2 text-sm text-destructive">{errors[name]}</p>}
    </fieldset>
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="flex min-h-0 flex-1 flex-col">
      <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-6 py-5">
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Como quer receber?</legend>
          <RadioGroup
            value={customer.method}
            onValueChange={(value) => {
              update({ method: value as FulfillmentMethod });
              setErrors({});
            }}
            aria-label="Como quer receber"
            className="grid-cols-2"
          >
            <RadioCard value="delivery">Entrega</RadioCard>
            <RadioCard value="pickup">Retirada</RadioCard>
          </RadioGroup>
        </fieldset>

        {customer.method === "delivery" ? (
          <>
            <CepField />
            {field("street", "Rua", { autoComplete: "address-line1" })}
            <div className="grid grid-cols-[7rem_1fr] gap-3">
              {field("number", "Número")}
              {field("neighborhood", "Bairro")}
            </div>
            {field("complement", "Complemento ou referência (opcional)")}
          </>
        ) : (
          <p className="rounded-md bg-muted p-3 text-sm">
            Retire em {STORE.address}. Preparo em {STORE.pickupTime}.
          </p>
        )}

        {field("name", "Seu nome", { autoComplete: "name" })}

        {yesNo("sauces", "Aceita sachês de molhos?")}
        {yesNo("napkins", "Aceita guardanapos?")}

        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Pagamento</legend>
          <RadioGroup
            value={customer.payment}
            onValueChange={(value) => update({ payment: value as PaymentMethod })}
            aria-label="Forma de pagamento"
            className="grid-cols-2"
          >
            {Object.entries(PAYMENT_LABELS).map(([value, label]) => (
              <RadioCard key={value} value={value}>
                {label}
              </RadioCard>
            ))}
          </RadioGroup>
        </fieldset>

        {customer.payment === "cash" &&
          field("changeFor", "Troco para quanto? (opcional)", { inputMode: "decimal", placeholder: "100,00" })}

        <div className="grid gap-2">
          <Label htmlFor="order-notes">Observações do pedido (opcional)</Label>
          <Textarea
            id="order-notes"
            maxLength={200}
            value={customer.notes}
            onChange={(event) => update({ notes: event.target.value })}
          />
        </div>
      </div>

      <div className="space-y-3 border-t border-border p-6">
        <OrderTotals subtotal={subtotal} method={customer.method} />
        <Button type="submit" size="lg" className="w-full">
          <MessageCircleIcon />
          Enviar pedido pelo WhatsApp
        </Button>
        <Button type="button" variant="ghost" className="w-full" onClick={onBack}>
          Voltar ao carrinho
        </Button>
      </div>
    </form>
  );
}
