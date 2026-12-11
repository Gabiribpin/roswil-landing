import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { IconWhatsApp } from "./icons";
import { siteConfig, whatsappLink } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-blush/50 bg-beige/60">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-[1.2fr_1fr] md:px-8">
        <div>
          <div className="flex items-center gap-4">
            <BrandLogo size="lg" />
            <div>
              <p className="font-display text-2xl text-ink md:text-3xl">
                {siteConfig.brandName}
              </p>
              <p className="text-sm text-ink-soft">{siteConfig.tagline}</p>
            </div>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-soft">
            Costura para você e para a sua empresa: facção, consertos e peças
            autorais em {siteConfig.location}.
          </p>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <Link href="/empresas" className="text-ink transition hover:text-rose-gold">
              Empresas
            </Link>
            <Link href="/loja" className="text-ink transition hover:text-rose-gold">
              Loja
            </Link>
            <Link href="/#servicos" className="text-ink transition hover:text-rose-gold">
              Serviços
            </Link>
            <Link href="/#contato" className="text-ink transition hover:text-rose-gold">
              Contato
            </Link>
          </div>
        </div>

        <div className="space-y-3 text-sm text-ink-soft md:justify-self-end">
          <p>
            <span className="font-medium text-ink">WhatsApp comercial:</span>{" "}
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-rose-gold"
            >
              <IconWhatsApp className="h-3.5 w-3.5" />
              {siteConfig.whatsappDisplay}
            </a>
          </p>
          <p>
            <span className="font-medium text-ink">E-mail:</span>{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="transition hover:text-rose-gold"
            >
              {siteConfig.email}
            </a>
          </p>
          {siteConfig.instagramUrl ? (
            <p>
              <span className="font-medium text-ink">Instagram:</span>{" "}
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-rose-gold"
              >
                @{siteConfig.instagramUrl.replace(/\/$/, "").split("/").pop()}
              </a>
            </p>
          ) : null}
          <p>
            <span className="font-medium text-ink">Atendimento:</span>{" "}
            {siteConfig.location}
          </p>
        </div>
      </div>

      <div className="border-t border-blush/40 px-5 py-5 text-center text-xs text-ink-soft md:px-8">
        © {year} {siteConfig.brandName}. Todos os direitos reservados.
      </div>
    </footer>
  );
}
