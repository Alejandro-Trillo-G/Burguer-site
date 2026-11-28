import { MapPinIcon, NavigationIcon } from "lucide-react";

import { Photo } from "@/components/photo";
import { Button } from "@/components/ui/button";
import { STORE } from "@/config/store";
import { getPhoto } from "@/lib/photos";

const query = encodeURIComponent(`${STORE.address}, ${STORE.city} - ${STORE.state}`);

export function Location() {
  return (
    <section id="localizacao" aria-labelledby="localizacao-titulo" className="scroll-mt-28 py-16 md:scroll-mt-20 md:py-24">
      <div className="container-page">
        <h2 id="localizacao-titulo" className="font-display text-4xl font-bold uppercase text-primary sm:text-5xl">
          Onde estamos
        </h2>
        <address className="mt-4 flex items-start gap-2 text-lg not-italic">
          <MapPinIcon className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
          <span>
            {STORE.address}, {STORE.city}/{STORE.state}
          </span>
        </address>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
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
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <Photo
            src={getPhoto("fachada")}
            alt={`Fachada da ${STORE.fullName}`}
            label="Foto do local: public/fotos/fachada.jpg"
            sizes="(min-width: 768px) 50vw, 100vw"
            className="aspect-[4/3] rounded-3xl"
          />
          <iframe
            title={`Mapa: ${STORE.address}`}
            src={`https://www.google.com/maps?q=${query}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="aspect-[4/3] h-full w-full rounded-3xl border border-border bg-muted"
          />
        </div>
      </div>
    </section>
  );
}
