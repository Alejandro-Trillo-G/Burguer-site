import { MapPinIcon, NavigationIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { STORE } from "@/config/store";

const query = encodeURIComponent(`${STORE.address}, ${STORE.city} - ${STORE.state}`);

export function Location() {
  return (
    <section id="localizacao" aria-labelledby="localizacao-titulo" className="scroll-mt-28 py-16 md:scroll-mt-20 md:py-24">
      <div className="container-page">
        <h2 id="localizacao-titulo" className="font-display text-4xl font-bold uppercase text-primary sm:text-5xl">
          Onde estamos
        </h2>
        <div className="mt-8 overflow-hidden rounded-3xl border border-border shadow-lg">
          <div className="flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between md:p-6">
            <address className="flex items-start gap-2 text-lg not-italic">
              <MapPinIcon className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
              <span>
                {STORE.address}, {STORE.city}/{STORE.state}
              </span>
            </address>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <a href={`https://www.google.com/maps/dir/?api=1&destination=${query}`} target="_blank" rel="noopener noreferrer">
                  <NavigationIcon />
                  Rota no Google Maps
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={`https://waze.com/ul?q=${query}&navigate=yes`} target="_blank" rel="noopener noreferrer">
                  Abrir no Waze
                </a>
              </Button>
            </div>
          </div>
          <iframe
            title={`Mapa: ${STORE.address}`}
            src={`https://www.google.com/maps?q=${query}&z=17&hl=pt-BR&output=embed`}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-[420px] w-full border-0 bg-muted md:h-[520px]"
          />
        </div>
      </div>
    </section>
  );
}
