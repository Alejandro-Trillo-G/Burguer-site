"use client";

import { PlusIcon } from "lucide-react";

import { Photo } from "@/components/photo";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { useUiStore } from "@/store/ui-store";
import type { Product } from "@/types";

export function ProductCard({ product, photo }: { product: Product; photo: string | null }) {
  const selectProduct = useUiStore((state) => state.selectProduct);

  return (
    <li className="flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
      <div className="relative">
        <Photo
          src={photo}
          alt={product.name}
          label={`Foto: ${product.id}.jpg`}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="aspect-[4/3]"
        />
        {product.highlight && (
          <p className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
            Destaque da casa
          </p>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h4 className="font-display text-2xl font-bold uppercase leading-tight">{product.name}</h4>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{product.description}</p>
        <div className="mt-4 flex items-center justify-between gap-4">
          <p className="font-display text-2xl font-bold tabular-nums text-primary">{formatPrice(product.priceCents)}</p>
          <Button onClick={() => selectProduct(product)} aria-label={`Adicionar ${product.name}`}>
            <PlusIcon />
            Adicionar
          </Button>
        </div>
      </div>
    </li>
  );
}
