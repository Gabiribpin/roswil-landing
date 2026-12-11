import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { IconWhatsApp } from "@/components/icons";
import { siteConfig, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Facção de costura para empresas",
  description:
    "Terceirização de costura em lotes para confecções e pequenas marcas em Americana/SP. Máquina reta e overloque, retiradas e entregas semanais.",
  alternates: { canonical: "/empresas" },
};

const empresaMessage =
  "Olá, Rosane! Vi a página para empresas do RW Ateliê e gostaria de conversar sobre facção / produção terceirizada.";

const highlights = [
  {
    title: "Terceirização de costura",
    description:
      "Apoio em costura e acabamentos para confecções, lojas e pequenas marcas que precisam terceirizar com confiança.",
  },
  {
    title: "Máquinas disponíveis",
    description:
      "Trabalho com máquina reta e overloque para montagem e acabamento das peças.",
  },
  {
    title: "Peças já cortadas",
    description:
      "Recebemos o corte pronto e fazemos a costura/montagem conforme a amostra aprovada.",
  },
  {
    title: "Pequenos lotes",
    description:
      "Produção em lotes com volume mínimo combinado — ideal para demandas recorrentes com produção programada conforme a demanda.",
  },
  {
    title: "Ciclo semanal",
    description:
      "Retiradas e entregas semanais mediante acordo: devolvemos o lote pronto e já levamos o próximo.",
  },
  {
    title: "Lote piloto",
    description:
      "Começamos com amostra ou lote-teste para validar tempo, qualidade e encaixe antes da rotina.",
  },
];

const segments = [
  "Confecções de roupas",
  "Fabricantes de bolsas e ecobags",
  "Fabricantes de capas e acessórios",
  "Empresas de brindes têxteis",
  "Fabricantes de artigos para casa",
  "Pequenas marcas independentes",
];

const steps = [
  "Alinhamos o tipo de peça, volume e amostra.",
  "Definimos lote mínimo, prazo semanal e logística.",
  "Você confirma a proposta por WhatsApp ou e-mail.",
  "Iniciamos com lote piloto e seguimos no ciclo semanal.",
];

export default function EmpresasPage() {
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

          <div className="mx-auto max-w-6xl px-5 pb-14 pt-8 md:px-8 md:pb-20">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-rose-gold">
              Para empresas · {siteConfig.location}
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight text-ink sm:text-5xl">
              Facção de costura e produção terceirizada
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
              O RW Ateliê apoia confecções e pequenas marcas com costura
              cuidadosa, em lotes, com comunicação clara e retiradas e entregas
              semanais mediante acordo.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink
                href={whatsappLink(empresaMessage)}
                external
                ariaLabel="Pedir orçamento empresarial pelo WhatsApp"
              >
                <IconWhatsApp className="h-4 w-4" />
                Pedir orçamento pelo WhatsApp
              </ButtonLink>
              <ButtonLink href="/#consertos" variant="secondary">
                Conheça nosso portfólio
              </ButtonLink>
            </div>
          </div>
        </section>

        <section className="pb-16 md:pb-20" aria-labelledby="oferecemos-title">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <h2
              id="oferecemos-title"
              className="font-display text-3xl text-ink sm:text-4xl"
            >
              O que oferecemos
            </h2>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {highlights.map((item) => (
                <li
                  key={item.title}
                  className="rounded-3xl border border-blush/60 bg-white/70 p-6 shadow-soft"
                >
                  <h3 className="font-display text-xl text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          className="pb-16 md:pb-20"
          aria-labelledby="segmentos-title"
        >
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <h2
              id="segmentos-title"
              className="font-display text-3xl text-ink sm:text-4xl"
            >
              Segmentos que atendemos
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">
              Atendemos diferentes tipos de produção. A viabilidade de cada
              serviço é avaliada caso a caso, conforme a peça e o volume.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {segments.map((segment) => (
                <li
                  key={segment}
                  className="rounded-2xl border border-blush/50 bg-beige/40 px-5 py-4 text-sm font-medium text-ink"
                >
                  {segment}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          className="border-y border-blush/40 bg-beige/40 py-16 md:py-20"
          aria-labelledby="modelo-title"
        >
          <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2 md:px-8">
            <div>
              <h2
                id="modelo-title"
                className="font-display text-3xl text-ink sm:text-4xl"
              >
                Modelo de trabalho
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                Produção organizada com previsibilidade e compromisso com os
                prazos. O foco é qualidade, acordo claro e parceria de longo
                prazo.
              </p>
              <ul className="mt-6 space-y-3 text-sm leading-relaxed text-ink-soft">
                <li>
                  <span className="font-medium text-ink">Logística:</span>{" "}
                  preferencialmente por conta da empresa (peças volumosas).
                </li>
                <li>
                  <span className="font-medium text-ink">Pagamento:</span> 1x por
                  semana, na entrega, via Pix.
                </li>
                <li>
                  <span className="font-medium text-ink">Qualidade:</span>{" "}
                  retrabalho por falha de costura por conta do ateliê; defeito de
                  corte/material por conta do cliente.
                </li>
              </ul>
            </div>
            <div className="rounded-[1.75rem] border border-blush/50 bg-white/80 p-6 shadow-soft sm:p-8">
              <h3 className="font-display text-2xl text-ink">Como começamos</h3>
              <ol className="mt-5 space-y-4">
                {steps.map((step, index) => (
                  <li key={step} className="flex gap-3 text-sm text-ink-soft">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blush/70 text-xs font-medium text-rose-gold">
                      {index + 1}
                    </span>
                    <span className="pt-1 leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24" aria-labelledby="cta-empresas-title">
          <div className="mx-auto max-w-3xl px-5 text-center md:px-8">
            <h2
              id="cta-empresas-title"
              className="font-display text-3xl text-ink sm:text-4xl"
            >
              Orçamento personalizado
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Conte o tipo de peça, volume aproximado e se a logística é por
              conta da empresa. Respondemos pelo WhatsApp com proposta clara.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink
                href={whatsappLink(empresaMessage)}
                external
                ariaLabel="Conversar sobre facção pelo WhatsApp"
              >
                <IconWhatsApp className="h-4 w-4" />
                Conversar pelo WhatsApp
              </ButtonLink>
              <ButtonLink
                href={`mailto:${siteConfig.email}?subject=${encodeURIComponent("Proposta de facção — RW Ateliê")}`}
                variant="secondary"
                external
              >
                Enviar e-mail
              </ButtonLink>
            </div>
            <p className="mt-6 text-sm text-ink-soft">
              WhatsApp comercial: {siteConfig.whatsappDisplay} ·{" "}
              {siteConfig.email}
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
