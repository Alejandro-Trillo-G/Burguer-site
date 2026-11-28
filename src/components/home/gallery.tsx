import { Photo } from "@/components/photo";
import { STORE } from "@/config/store";
import { getPhoto } from "@/lib/photos";

export function Gallery() {
  return (
    <section id="fotos" aria-labelledby="fotos-titulo" className="on-wine scroll-mt-28 bg-wine-deep py-16 text-white md:scroll-mt-20 md:py-24">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="fotos-titulo" className="font-display text-4xl font-bold uppercase sm:text-5xl">
            Direto da chapa
          </h2>
          <a
            href={`https://www.instagram.com/${STORE.instagram}/`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center break-all text-accent underline underline-offset-4"
          >
            @{STORE.instagram}
          </a>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <li key={n} className={n === 2 ? "sm:translate-y-6" : undefined}>
              <Photo
                src={getPhoto(`galeria-${n}`)}
                alt={`Foto ${n} da ${STORE.fullName}`}
                label={`Foto: galeria-${n}.jpg`}
                sizes="(min-width: 640px) 33vw, 100vw"
                className="aspect-square rounded-3xl"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
