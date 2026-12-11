import Link from "next/link";

const paths = [
  {
    href: "/empresas",
    eyebrow: "Para empresas",
    title: "Facção de costura",
    description:
      "Produção terceirizada em lotes, com retirada e entrega semanal. Ideal para confecções e pequenas marcas.",
    cta: "Ver página para empresas",
  },
  {
    href: "/#consertos",
    eyebrow: "Para você",
    title: "Consertos e ajustes",
    description:
      "Consertos, barras, zíper e refinamentos com capricho para recuperar e ajustar suas peças.",
    cta: "Ver consertos",
  },
  {
    href: "/loja",
    eyebrow: "Nossa loja",
    title: "Peças autorais",
    description:
      "Bolsas, panos de prato e peças confeccionadas no ateliê. Consulte e compre pelo WhatsApp.",
    cta: "Abrir loja",
  },
] as const;

export function CommercialPaths() {
  return (
    <section
      id="caminhos"
      className="relative scroll-mt-24 py-16 md:py-20"
      aria-labelledby="caminhos-title"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-rose-gold">
            RW Ateliê
          </p>
          <h2
            id="caminhos-title"
            className="mt-3 font-display text-3xl text-ink sm:text-4xl"
          >
            Costura, criatividade e compromisso
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            Soluções em costura para você e para a sua empresa.
          </p>
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {paths.map((path) => (
            <li key={path.href}>
              <Link
                href={path.href}
                className="group flex h-full flex-col rounded-[1.75rem] border border-blush/60 bg-white/75 p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-rose-gold/40 hover:shadow-lift"
              >
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-rose-gold">
                  {path.eyebrow}
                </p>
                <h3 className="mt-3 font-display text-2xl text-ink">
                  {path.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">
                  {path.description}
                </p>
                <span className="mt-6 text-sm font-medium text-rose-gold transition group-hover:text-rose-gold-deep">
                  {path.cta} →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
