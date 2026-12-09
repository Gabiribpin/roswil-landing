export type ServiceItem = {
  id: string;
  title: string;
  description: string;
  icon: "needle" | "overlock" | "hem" | "repair" | "order" | "partners" | "cloth";
};

export const services: ServiceItem[] = [
  {
    id: "panos-de-prato",
    title: "Panos de prato confeccionados",
    description:
      "Panos de prato artesanais com barrados estampados e acabamento caprichado — ideais para presente, casa ou encomenda.",
    icon: "cloth",
  },
  {
    id: "bolsas",
    title: "Bolsas confeccionadas",
    description:
      "Bolsas artesanais confeccionadas no ateliê — peças prontas, com acabamento caprichado e estampas exclusivas.",
    icon: "order",
  },
  {
    id: "overloque",
    title: "Acabamentos em overloque",
    description:
      "Acabamentos limpos e resistentes em overloque para valorizar o resultado final de cada peça.",
    icon: "overlock",
  },
  {
    id: "barras-ajustes",
    title: "Barras e ajustes",
    description:
      "Barras, ajustes de comprimento e pequenos refinamentos para deixar a peça no tamanho certo.",
    icon: "hem",
  },
  {
    id: "consertos",
    title: "Consertos de roupas",
    description:
      "Consertos feitos com capricho para recuperar e prolongar o uso das suas peças.",
    icon: "repair",
  },
  {
    id: "parceria",
    title: "Parceria com confecções e pequenas marcas",
    description:
      "Apoio em costura e acabamentos para confecções, lojas, marcas e costureiras que precisam terceirizar.",
    icon: "partners",
  },
];

export const dishTowelPhotos = [
  {
    src: "/images/panos-de-prato/01-frutas.jpg",
    alt: "Panos de prato com barrados de frutas empilhados",
  },
  {
    src: "/images/panos-de-prato/02-frutas-grade.jpg",
    alt: "Coleção de panos de prato com estampas de frutas",
  },
  {
    src: "/images/panos-de-prato/04-aberto.jpg",
    alt: "Pano de prato aberto com barrado de frutas e detalhes dobrados",
  },
  {
    src: "/images/panos-de-prato/05-cafe-pimenta.jpg",
    alt: "Panos de prato com temas de café e pimentas",
  },
] as const;

export const bagPhotos = [
  {
    src: "/images/bolsas/01-florais.jpg",
    alt: "Bolsas de tecido confeccionadas com estampas florais rosa e verde-água",
  },
] as const;

export const repairPairs = [
  {
    title: "Peça de couro — zíper e acabamento",
    photos: [
      {
        label: "Antes",
        src: "/images/consertos/antes-01.jpg",
        alt: "Antes do conserto — peça de couro com detalhe do cós",
      },
      {
        label: "Antes",
        src: "/images/consertos/antes-02.jpg",
        alt: "Antes do conserto — rasgo junto ao zíper",
      },
      {
        label: "Depois",
        src: "/images/consertos/depois-01.jpg",
        alt: "Depois do conserto — zíper e frente recuperados",
      },
      {
        label: "Depois",
        src: "/images/consertos/depois-02.jpg",
        alt: "Depois do conserto — costura nas costas",
      },
    ],
  },
  {
    title: "Jeans — troca/conserto de zíper",
    photos: [
      {
        label: "Antes",
        src: "/images/consertos/peca02-antes.jpg",
        alt: "Antes — zíper do jeans com tecido solto e desfiado",
      },
      {
        label: "Depois",
        src: "/images/consertos/peca02-depois.jpg",
        alt: "Depois — zíper do jeans recuperado",
      },
    ],
  },
  {
    title: "Jeans — ajuste de cintura",
    photos: [
      {
        label: "Antes",
        src: "/images/consertos/peca03-antes.jpg",
        alt: "Antes — jeans com cós removido para ajuste",
      },
      {
        label: "Depois",
        src: "/images/consertos/peca03-depois.jpg",
        alt: "Depois — jeans com cintura ajustada e reforçada",
      },
    ],
  },
] as const;

export const serviceTypeOptions = [
  "Panos de prato confeccionados",
  "Bolsas confeccionadas",
  "Acabamentos em overloque",
  "Barras e ajustes",
  "Consertos de roupas",
  "Parceria / facção",
  "Outro",
];

export const differentials = [
  {
    title: "Cuidado em cada peça",
    description: "Atenção aos detalhes do início ao fim de cada trabalho.",
  },
  {
    title: "Acabamento bem-feito",
    description: "Acabamentos limpos, com padrão profissional e capricho.",
  },
  {
    title: "Atendimento próximo",
    description: "Comunicação clara e acompanhamento próximo do seu pedido.",
  },
  {
    title: "Responsabilidade com os pedidos",
    description: "Compromisso com prazos combinados e com a qualidade entregue.",
  },
  {
    title: "Orçamento sem compromisso",
    description: "Tire dúvidas e peça orçamento pelo WhatsApp, sem pressão.",
  },
  {
    title: "Serviços personalizados",
    description: "Soluções alinhadas à necessidade de cada cliente ou parceria.",
  },
];
