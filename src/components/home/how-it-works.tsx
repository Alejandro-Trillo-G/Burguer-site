const STEPS = [
  { title: "Escolha", text: "Monte cada item com ponto da carne, adicionais e observações." },
  { title: "Confirme", text: "Informe entrega ou retirada e a forma de pagamento." },
  { title: "Envie", text: "O WhatsApp abre com o pedido pronto. É só apertar enviar." },
];

export function HowItWorks() {
  return (
    <section aria-labelledby="como-pedir" className="border-t border-border py-16">
      <div className="container-page">
        <h2 id="como-pedir" className="font-display text-3xl font-bold uppercase">
          Como pedir
        </h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <li key={step.title} className="flex gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary font-display text-lg font-bold text-primary-foreground">
                {index + 1}
              </span>
              <div>
                <h3 className="font-semibold">{step.title}</h3>
                <p className="mt-1 max-w-xs text-muted-foreground">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
