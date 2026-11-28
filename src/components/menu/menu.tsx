import { CategoryNav } from "@/components/menu/category-nav";
import { ProductCard } from "@/components/menu/product-card";
import { STORE } from "@/config/store";
import { DEMO_PHOTOS } from "@/data/demo-photos";
import { CATEGORIES, PRODUCTS } from "@/data/menu";
import { getPhoto } from "@/lib/photos";

export function Menu() {
  return (
    <section id="cardapio" aria-labelledby="cardapio-titulo" className="scroll-mt-28 pb-20 md:scroll-mt-20">
      <div className="container-page pt-16">
        <h2 id="cardapio-titulo" className="font-display text-4xl font-bold uppercase sm:text-5xl">
          Cardápio
        </h2>
        {STORE.menuIsSample && (
          <p role="note" className="mt-4 rounded-md border border-accent bg-accent/15 px-4 py-3 text-sm">
            Cardápio de demonstração: itens e preços são exemplos e ainda precisam ser confirmados pela loja.
          </p>
        )}
        {PRODUCTS.some((product) => getPhoto(product.id) === DEMO_PHOTOS[product.id]) && (
          <p className="mt-3 text-sm text-muted-foreground">Fotos ilustrativas.</p>
        )}
      </div>

      <CategoryNav categories={CATEGORIES} />

      <div className="container-page">
        {CATEGORIES.map((category) => (
          <section
            key={category.id}
            id={category.id}
            aria-labelledby={`${category.id}-titulo`}
            className="scroll-mt-44 pt-12 md:scroll-mt-40"
          >
            <h3 id={`${category.id}-titulo`} className="font-display text-3xl font-bold uppercase text-primary">
              {category.name}
            </h3>
            <p className="mt-1 text-muted-foreground">{category.description}</p>
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {PRODUCTS.filter((product) => product.categoryId === category.id).map((product) => (
                <ProductCard key={product.id} product={product} photo={getPhoto(product.id)} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
