import { RadioCard, RadioGroup } from "@/components/ui/radio-group";
import { DONENESS_OPTIONS } from "@/config/store";
import type { Doneness } from "@/types";

interface Props {
  legend: string;
  value: Doneness | undefined;
  error?: boolean;
  onChange: (value: Doneness) => void;
}

export function DonenessField({ legend, value, error, onChange }: Props) {
  return (
    <fieldset data-invalid={error || undefined}>
      <legend className="mb-2 text-sm font-semibold">{legend}</legend>
      <RadioGroup
        value={value ?? ""}
        onValueChange={(next) => onChange(next as Doneness)}
        aria-label={legend}
        aria-required="true"
        className="grid-cols-3"
      >
        {DONENESS_OPTIONS.map((option) => (
          <RadioCard key={option.value} value={option.value} className="px-2 text-center">
            {option.label}
          </RadioCard>
        ))}
      </RadioGroup>
      {error && <p className="mt-2 text-sm text-destructive">Escolha o ponto deste lanche.</p>}
    </fieldset>
  );
}
