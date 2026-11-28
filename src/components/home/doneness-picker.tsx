"use client";

import { RadioCard, RadioGroup } from "@/components/ui/radio-group";
import { DONENESS_OPTIONS } from "@/config/store";
import { useCartStore } from "@/store/cart-store";
import type { Doneness } from "@/types";

const CENTER_COLOR: Record<Doneness, string> = {
  "mal-passado": "#b3263a",
  "ao-ponto": "#cf6a6c",
  "bem-passado": "#8a5b45",
};

export function DonenessPicker() {
  const doneness = useCartStore((state) => state.preferredDoneness);
  const setDoneness = useCartStore((state) => state.setPreferredDoneness);
  const selected = DONENESS_OPTIONS.find((option) => option.value === doneness);

  return (
    <div className="rounded-2xl bg-card p-6 text-card-foreground shadow-lg sm:p-8">
      <h2 id="doneness-title" className="font-display text-3xl font-bold uppercase">
        Qual é o seu ponto?
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Sua escolha já vem marcada nos hambúrgueres artesanais.
      </p>

      {/* Corte transversal do blend: o miolo muda conforme o ponto escolhido. */}
      <svg viewBox="0 0 320 130" className="mx-auto mt-6 w-full max-w-sm" aria-hidden="true">
        <rect x="8" y="15" width="304" height="100" rx="48" fill="#3f2018" />
        <rect x="20" y="27" width="280" height="76" rx="37" fill="#7a432f" />
        <ellipse
          cx="160"
          cy="65"
          rx={doneness === "mal-passado" ? 122 : doneness === "ao-ponto" ? 100 : 74}
          ry={doneness === "mal-passado" ? 29 : doneness === "ao-ponto" ? 22 : 13}
          fill={CENTER_COLOR[doneness]}
          className="transition-all duration-500"
        />
      </svg>

      <RadioGroup
        value={doneness}
        onValueChange={(value) => setDoneness(value as Doneness)}
        aria-labelledby="doneness-title"
        className="mt-6 grid-cols-3"
      >
        {DONENESS_OPTIONS.map((option) => (
          <RadioCard key={option.value} value={option.value} className="px-2 text-center">
            {option.label}
          </RadioCard>
        ))}
      </RadioGroup>
      <p className="mt-4 text-center text-sm text-muted-foreground" aria-live="polite">
        {selected?.hint}
      </p>
    </div>
  );
}
