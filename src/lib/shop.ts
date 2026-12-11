export type ShopProduct = {
  id: string;
  name: string;
  category: "bolsas" | "panos" | "ecobags";
  description: string;
  measures: string;
  priceLabel: string;
  availability: "disponivel" | "sob-consulta" | "em-breve";
  image: string;
  imageAlt: string;
};

export const shopProducts: ShopProduct[] = [
  {
    id: "bolsa-floral-rosa",
    name: "Bolsa floral rosa",
    category: "bolsas",
    description:
      "Bolsa artesanal confeccionada no ateliê, com estampa floral e acabamento caprichado.",
    measures: "Consulte medidas pelo WhatsApp",
    priceLabel: "Sob consulta",
    availability: "disponivel",
    image: "/images/bolsas/01-florais.jpg",
    imageAlt: "Bolsa de tecido rosa com estampa floral confeccionada no RW Ateliê",
  },
  {
    id: "bolsa-floral-verde",
    name: "Bolsa floral verde-água",
    category: "bolsas",
    description:
      "Bolsa artesanal confeccionada no ateliê, com estampa floral em tons verde-água e bege.",
    measures: "Consulte medidas pelo WhatsApp",
    priceLabel: "Sob consulta",
    availability: "disponivel",
    image: "/images/bolsas/01-florais.jpg",
    imageAlt:
      "Bolsa de tecido bege com estampa floral verde-água confeccionada no RW Ateliê",
  },
  {
    id: "panos-frutas",
    name: "Panos de prato — frutas",
    category: "panos",
    description:
      "Panos de prato com barrados estampados de frutas e acabamento caprichado.",
    measures: "Pano de prato padrão",
    priceLabel: "Sob consulta",
    availability: "disponivel",
    image: "/images/panos-de-prato/01-frutas.jpg",
    imageAlt: "Panos de prato com barrados de frutas",
  },
  {
    id: "panos-frutas-grade",
    name: "Panos de prato — coleção frutas",
    category: "panos",
    description:
      "Coleção de panos de prato com estampas de frutas e acabamento artesanal.",
    measures: "Pano de prato padrão",
    priceLabel: "Sob consulta",
    availability: "disponivel",
    image: "/images/panos-de-prato/02-frutas-grade.jpg",
    imageAlt: "Coleção de panos de prato com estampas de frutas",
  },
  {
    id: "panos-cafe",
    name: "Panos de prato — café e pimenta",
    category: "panos",
    description:
      "Panos de prato com temas de café e pimentas, ideais para cozinha e presente.",
    measures: "Pano de prato padrão",
    priceLabel: "Sob consulta",
    availability: "disponivel",
    image: "/images/panos-de-prato/05-cafe-pimenta.jpg",
    imageAlt: "Panos de prato com temas de café e pimentas",
  },
  {
    id: "ecobags",
    name: "Ecobags",
    category: "ecobags",
    description:
      "Ecobags confeccionadas no ateliê. Em breve com fotos e modelos no catálogo.",
    measures: "A definir",
    priceLabel: "Em breve",
    availability: "em-breve",
    image: "/images/panos-de-prato/04-aberto.jpg",
    imageAlt: "Peça confeccionada no ateliê — ecobags em breve",
  },
];

export const availabilityLabel: Record<ShopProduct["availability"], string> = {
  disponivel: "Disponível",
  "sob-consulta": "Sob consulta",
  "em-breve": "Em breve",
};

export function shopWhatsAppMessage(product: ShopProduct): string {
  return `Olá, Rosane! Vi o produto "${product.name}" na loja do site e gostaria de saber disponibilidade e valor.`;
}
