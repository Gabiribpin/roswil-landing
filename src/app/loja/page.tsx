import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { IconWhatsApp } from "@/components/icons";
import {
  availabilityLabel,
  shopProducts,
  shopWhatsAppMessage,
} from "@/lib/shop";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Loja — bolsas, panos e peças autorais",
  description:
    "Catálogo do RW Ateliê: bolsas, panos de prato e peças confeccionadas no ateliê. Consulte e compre pelo WhatsApp.",
  alternates: { canonical: "/loja" },
};

export default function LojaPage() {
  return (
    <>
      <Header />
      <main id="conteudo-principal">
        <section className="relative overflow-hidden pt-32 md:pt-36">
          <div
            className="pointer-events-none absolute inset-0 -z-10"
            aria-hidden="true"
          >
            <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-beige/70 blur-3xl" />
            <div className="absolute right-0 top-32 h-80 w-80 rounded-full bg-[#f4ebe4]/80 blur-3xl" />
          </div>

          <div className="mx-auto max-w-6xl px-5 pb-10 pt-8 md:px-8">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-rose-gold">
              Nossa loja
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight text-ink sm:text-5xl">
              Bolsas, panos de prato e peças autorais
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
              Peças confeccionadas no ateliê. Sem carrinho online por enquanto:
              escolha o item e finalize a compra pelo WhatsApp.
            </p>
          </div>
        </section>

        <section className="pb-20 md:pb-28" aria-label="Catálogo de produtos">
          <ul className="mx-auto grid max-w-6xl gap-6 px-5 sm:grid-cols-2 lg:grid-cols-3 md:px-8">
            {shopProducts.map((product) => {
              const canBuy = product.availability !== "em-breve";
              return (
                <li
                  key={product.id}
                  className="flex flex-col overflow-hidden rounded-[1.75rem] border border-blush/60 bg-white/80 shadow-soft"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-beige/40">
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-rose-gold">
                      {product.category === "bolsas"
                        ? "Bolsas"
                        : product.category === "panos"
                          ? "Panos de prato"
                          : "Ecobags"}
                    </p>
                    <h2 className="mt-2 font-display text-xl text-ink">
                      {product.name}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                      {product.description}
                    </p>
                    <dl className="mt-4 space-y-1.5 text-sm text-ink-soft">
                      <div className="flex justify-between gap-3">
                        <dt>Medidas</dt>
                        <dd className="text-right text-ink">{product.measures}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt>Preço</dt>
                        <dd className="text-right font-medium text-ink">
                          {product.priceLabel}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt>Disponibilidade</dt>
                        <dd className="text-right text-ink">
                          {availabilityLabel[product.availability]}
                        </dd>
                      </div>
                    </dl>
                    <div className="mt-5">
                      {canBuy ? (
                        <ButtonLink
                          href={whatsappLink(shopWhatsAppMessage(product))}
                          external
                          className="w-full"
                          ariaLabel={`Comprar ${product.name} pelo WhatsApp`}
                        >
                          <IconWhatsApp className="h-4 w-4" />
                          Comprar pelo WhatsApp
                        </ButtonLink>
                      ) : (
                        <p className="rounded-full border border-blush/50 bg-beige/50 px-4 py-3 text-center text-sm text-ink-soft">
                          Em breve no catálogo
                        </p>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
