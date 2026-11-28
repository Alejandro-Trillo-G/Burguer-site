import { CartSheet } from "@/components/cart/cart-sheet";
import { MobileCartBar } from "@/components/cart/mobile-cart-bar";
import { DonenessPicker } from "@/components/home/doneness-picker";
import { Gallery } from "@/components/home/gallery";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { Location } from "@/components/home/location";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Menu } from "@/components/menu/menu";
import { ProductDialog } from "@/components/menu/product-dialog";
import { StoreHydration } from "@/components/store-hydration";

export default function HomePage() {
  return (
    <>
      <StoreHydration />
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-3 focus:font-semibold focus:text-accent-foreground">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Menu />
        <Gallery />
        <section className="bg-muted py-16">
          <div className="container-page max-w-2xl">
            <DonenessPicker />
          </div>
        </section>
        <HowItWorks />
        <Location />
      </main>
      <Footer />
      <MobileCartBar />
      <ProductDialog />
      <CartSheet />
    </>
  );
}
