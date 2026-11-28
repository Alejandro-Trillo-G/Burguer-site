"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";
import type { Category } from "@/types";

export function CategoryNav({ categories }: { categories: Category[] }) {
  const [active, setActive] = useState(categories[0]?.id);

  // Destaca a categoria que está passando logo abaixo da barra fixa.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-180px 0px -60% 0px" },
    );

    categories.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [categories]);

  return (
    <nav
      aria-label="Categorias do cardápio"
      className="sticky top-[108px] z-30 md:top-20 mt-6 border-y border-border bg-background"
    >
      <ul className="container-page flex gap-2 overflow-x-auto py-3">
        {categories.map((category) => (
          <li key={category.id}>
            <a
              href={`#${category.id}`}
              aria-current={active === category.id ? "true" : undefined}
              className={cn(
                "flex h-11 items-center whitespace-nowrap rounded-full px-5 font-display uppercase tracking-wide",
                active === category.id ? "bg-primary text-primary-foreground" : "hover:bg-muted",
              )}
            >
              {category.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
