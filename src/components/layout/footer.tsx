import { STORE } from "@/config/store";

export function Footer() {
  return (
    <footer className="on-wine bg-wine-deep pb-28 pt-16 text-white md:pb-16">
      <div className="container-page grid gap-10 md:grid-cols-3">
        <div>
          <h2 className="font-display text-3xl font-bold uppercase">{STORE.fullName}</h2>
          <p className="mt-3 text-white/70">Mais do que um hambúrguer.</p>
        </div>
        <div>
          <h3 className="font-semibold text-accent">Onde estamos</h3>
          <address className="mt-3 not-italic leading-relaxed text-white/80">
            {STORE.address}
            <br />
            {STORE.city}/{STORE.state}
          </address>
          <a
            className="mt-3 inline-flex min-h-11 items-center break-all underline underline-offset-4 hover:text-accent"
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              `${STORE.address}, ${STORE.city} ${STORE.state}`,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Abrir no mapa
          </a>
        </div>
        <div>
          <h3 className="font-semibold text-accent">Pedidos e novidades</h3>
          <dl className="mt-3 space-y-1 text-white/80">
            <div>
              <dt className="inline">Entrega: </dt>
              <dd className="inline">{STORE.deliveryTime}</dd>
            </div>
            <div>
              <dt className="inline">Retirada: </dt>
              <dd className="inline">{STORE.pickupTime}</dd>
            </div>
          </dl>
          <a
            className="mt-3 inline-flex min-h-11 items-center break-all underline underline-offset-4 hover:text-accent"
            href={`https://www.instagram.com/${STORE.instagram}/`}
            target="_blank"
            rel="noopener noreferrer"
          >
            @{STORE.instagram}
          </a>
        </div>
      </div>
    </footer>
  );
}
