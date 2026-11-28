import { MapPinIcon } from "lucide-react";

import { Photo } from "@/components/photo";
import { Button } from "@/components/ui/button";
import { STORE } from "@/config/store";
import { getPhoto } from "@/lib/photos";

export function Hero() {
  return (
    <section id="inicio" className="on-wine scroll-mt-28 overflow-hidden bg-primary text-primary-foreground">
      <div className="container-page grid items-center gap-10 py-12 md:grid-cols-[1.1fr_1fr] md:py-20">
        <div>
          <p className="font-display text-lg uppercase tracking-[0.2em] text-accent">Mais do que um hambúrguer</p>
          <h1 className="mt-4 text-balance font-display text-[2.75rem] font-bold uppercase leading-[1.1] sm:text-6xl lg:text-7xl">
            Hambúrguer gourmet em {STORE.city}, <span className="text-accent">do seu jeito.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/85">
            Escolha, monte o carrinho e envie o pedido direto pelo WhatsApp.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="accent" size="lg">
              <a href="#cardapio">Montar pedido</a>
            </Button>
            <Button asChild variant="light" size="lg">
              <a href="#localizacao">
                <MapPinIcon />
                Como chegar
              </a>
            </Button>
          </div>
          <p className="mt-6 text-sm text-white/80">
            Entrega em {STORE.deliveryTime} · Retirada em {STORE.pickupTime}
          </p>
        </div>
        <Photo
          src={getPhoto("destaque")}
          alt={`Hambúrguer da ${STORE.fullName}`}
          label="Foto principal: public/fotos/destaque.jpg"
          sizes="(min-width: 768px) 45vw, 100vw"
          priority
          quality={90}
          className="mx-auto aspect-[4/5] w-full max-w-[480px] rounded-t-full rounded-b-3xl border-4 border-accent shadow-2xl shadow-wine-deep"
        />
      </div>
    </section>
  );
}
