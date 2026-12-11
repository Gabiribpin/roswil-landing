import Image from "next/image";
import {
  bagPhotos,
  dishTowelPhotos,
  repairPairs,
  services,
} from "@/lib/services";
import { whatsappLink } from "@/lib/site";
import { ButtonLink } from "./ButtonLink";
import { IconWhatsApp, serviceIcons } from "./icons";

const dishTowelMessage =
  "Olá, Rosane! Vi os panos de prato confeccionados no site e gostaria de saber mais / pedir orçamento.";

const bagMessage =
  "Olá, Rosane! Vi as bolsas confeccionadas no site e gostaria de saber se tem disponível / pedir orçamento.";

const repairMessage =
  "Olá, Rosane! Vi os consertos no site e gostaria de saber mais / pedir orçamento.";

export function Services() {
  return (
    <section
      id="servicos"
      className="relative scroll-mt-24 py-20 md:py-28"
      aria-labelledby="servicos-title"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-rose-gold">
            Serviços
          </p>
          <h2
            id="servicos-title"
            className="mt-3 font-display text-3xl text-ink sm:text-4xl"
          >
            Soluções de costura para o seu dia a dia e para a sua produção
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            Atendimento para confecções, pequenas marcas, lojas, costureiras e
            quem precisa de ajustes, consertos ou peças confeccionadas com
            capricho.
          </p>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = serviceIcons[service.icon];
            return (
              <li
                key={service.id}
                className="group rounded-3xl border border-blush/60 bg-white/70 p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-rose-gold/35 hover:shadow-lift"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-blush/70 text-rose-gold transition group-hover:bg-rose-gold group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl text-ink">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {service.description}
                </p>
              </li>
            );
          })}
        </ul>

        <div
          id="panos-de-prato"
          className="mt-16 scroll-mt-28 rounded-[2rem] border border-blush/50 bg-beige/40 px-5 py-10 sm:px-8 sm:py-12"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-rose-gold">
              Destaque
            </p>
            <h3 className="mt-3 font-display text-2xl text-ink sm:text-3xl">
              Panos de prato confeccionados
            </h3>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              Peças com barrados estampados e acabamento caprichado. Ideais para
              o dia a dia, presentes e encomendas. Peça pelo WhatsApp.
            </p>
          </div>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {dishTowelPhotos.map((photo) => (
              <li
                key={photo.src}
                className="overflow-hidden rounded-2xl border border-white/80 bg-white shadow-soft"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={800}
                  height={960}
                  className="aspect-[4/5] h-auto w-full object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </li>
            ))}
          </ul>

          <div className="mt-8 flex justify-center">
            <ButtonLink
              href={whatsappLink(dishTowelMessage)}
              external
              ariaLabel="Pedir panos de prato pelo WhatsApp"
            >
              <IconWhatsApp className="h-4 w-4" />
              Pedir panos de prato pelo WhatsApp
            </ButtonLink>
          </div>
        </div>

        <div
          id="bolsas"
          className="mt-16 scroll-mt-28 rounded-[2rem] border border-blush/50 bg-beige/40 px-5 py-10 sm:px-8 sm:py-12"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-rose-gold">
              Confeccionado
            </p>
            <h3 className="mt-3 font-display text-2xl text-ink sm:text-3xl">
              Bolsas artesanais
            </h3>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              Peças confeccionadas no ateliê, com estampas e acabamento
              caprichado. Veja o catálogo na loja ou consulte pelo WhatsApp.
            </p>
          </div>

          <ul className="mx-auto mt-8 grid max-w-xl gap-4">
            {bagPhotos.map((photo) => (
              <li
                key={photo.src}
                className="overflow-hidden rounded-2xl border border-white/80 bg-white shadow-soft"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={1200}
                  height={900}
                  className="aspect-[4/3] h-auto w-full object-cover"
                  sizes="(max-width: 640px) 100vw, 560px"
                />
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href="/loja" ariaLabel="Abrir loja do ateliê">
              Ver loja
            </ButtonLink>
            <ButtonLink
              href={whatsappLink(bagMessage)}
              external
              variant="secondary"
              ariaLabel="Consultar bolsas pelo WhatsApp"
            >
              <IconWhatsApp className="h-4 w-4" />
              Consultar no WhatsApp
            </ButtonLink>
          </div>
        </div>

        <div
          id="consertos"
          className="mt-16 scroll-mt-28 rounded-[2rem] border border-blush/50 bg-beige/40 px-5 py-10 sm:px-8 sm:py-12"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-rose-gold">
              Antes e depois
            </p>
            <h3 className="mt-3 font-display text-2xl text-ink sm:text-3xl">
              Consertos de roupas
            </h3>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              Peças recuperadas com capricho — zíper, cintura e acabamento.
              Peça orçamento pelo WhatsApp.
            </p>
          </div>

          <div className="mt-10 space-y-10">
            {repairPairs.map((pair) => (
              <div key={pair.title}>
                <h4 className="mb-4 text-center font-display text-lg text-ink">
                  {pair.title}
                </h4>
                <ul
                  className={`mx-auto grid gap-4 ${
                    pair.photos.length > 2
                      ? "max-w-4xl sm:grid-cols-2 lg:grid-cols-4"
                      : "max-w-2xl sm:grid-cols-2"
                  }`}
                >
                  {pair.photos.map((photo) => (
                    <li key={photo.src}>
                      <figure className="overflow-hidden rounded-2xl border border-white/80 bg-white shadow-soft">
                        <div className="relative">
                          <Image
                            src={photo.src}
                            alt={photo.alt}
                            width={800}
                            height={1067}
                            className="aspect-[3/4] h-auto w-full object-cover"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          />
                          <figcaption className="absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] text-white">
                            {photo.label}
                          </figcaption>
                        </div>
                      </figure>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <ButtonLink
              href={whatsappLink(repairMessage)}
              external
              ariaLabel="Pedir conserto pelo WhatsApp"
            >
              <IconWhatsApp className="h-4 w-4" />
              Pedir conserto pelo WhatsApp
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
