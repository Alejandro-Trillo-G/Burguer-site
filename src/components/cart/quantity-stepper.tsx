"use client";

import { MinusIcon, PlusIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { MAX_QUANTITY } from "@/lib/cart";

interface Props {
  value: number;
  onChange: (value: number) => void;
  label: string;
}

export function QuantityStepper({ value, onChange, label }: Props) {
  return (
    <div role="group" aria-label={`Quantidade de ${label}`} className="flex items-center gap-1">
      <Button
        type="button"
        variant="outline"
        size="icon"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
        aria-label="Diminuir quantidade"
      >
        <MinusIcon />
      </Button>
      <span className="w-8 text-center font-semibold tabular-nums" aria-live="polite">
        {value}
      </span>
      <Button
        type="button"
        variant="outline"
        size="icon"
        disabled={value >= MAX_QUANTITY}
        onClick={() => onChange(value + 1)}
        aria-label="Aumentar quantidade"
      >
        <PlusIcon />
      </Button>
    </div>
  );
}
