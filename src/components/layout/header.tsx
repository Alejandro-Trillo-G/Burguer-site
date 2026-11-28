import Image from "next/image";

import { CartButton } from "@/components/cart/cart-button";
import { STORE } from "@/config/store";
import { asset } from "@/lib/asset";

const LINKS = [
  { href: "#cardapio", label: "Cardápio" },
  { href: "#fotos", label: "Direto da chapa" },
  { href: "#localizacao", label: "Localização" },
];

export function Header() {
  return (
    <header className="on-wine sticky top-0 z-40 bg-wine-deep text-white">
      <div className="container-page flex flex-wrap items-center justify-between gap-x-4 md:h-20 md:flex-nowrap">
        <a href="#inicio" className="flex h-16 items-center gap-3">
          <Image src={asset("/logo.png")} alt="" width={52} height={52} priority className="rounded-full ring-2 ring-accent" />
          <span className="font-display uppercase leading-none">
            <span className="block text-2xl font-bold tracking-wide">{STORE.name}</span>
            <span className="block text-xs tracking-[0.2em] text-accent">Hamburgueria</span>
          </span>
        </a>
        <nav aria-label="Principal" className="order-last w-full border-t border-white/15 md:order-none md:ml-auto md:w-auto md:border-0">
          <ul className="flex justify-between gap-2 md:gap-8">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="flex h-11 items-center whitespace-nowrap font-display text-[13px] uppercase hover:text-accent sm:px-1 sm:text-base sm:tracking-wider">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <CartButton />
      </div>
    </header>
  );
}
