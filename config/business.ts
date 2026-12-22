/** Configuração comercial centralizada. Revise docs/PENDING_ITEMS.md antes de publicar. */
export const domain = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(
  /\/$/,
  "",
);
export const demo =
  process.env.NEXT_PUBLIC_DEMO !== "false" || !domain?.startsWith("https://");
export const business = {
  name: "Pet Peludo",
  brand: "Pet Peludo",
  label: "Banho e estética animal",
  theme: "peludo",
  headline: "Um momento de carinho para seu peludo.",
  subtitle:
    "Cuidados de higiene e estética animal no Parque da Matriz. Consulte os serviços para seu pet.",
  cta: "Ligar para consultar",
  listing: "Serviços",
  route: "servicos",
  phone: "(51) 99991-1632",
  number: "5551999911632",
  whatsapp: false,
  address: "Rua Corcovado (número a confirmar)",
  district: "Parque da Matriz",
  social: "",
  socialLabel: "Instagram",
  intro:
    "Pet shop associado a banho e estética animal em Cachoeirinha. Consulte os cuidados disponíveis diretamente.",
  photo: "Cão branco com pelagem macia e toalha em cenário ilustrativo.",
  steps: [
    [
      "Escolha a opção",
      "Confira as áreas de atendimento e o que deseja consultar.",
    ],
    [
      "Fale com a equipe",
      "Confirme valores, disponibilidade e informações da sua visita.",
    ],
    [
      "Combine sua visita",
      "O atendimento depende da confirmação do estabelecimento.",
    ],
  ],
  features: [
    ["Higiene", "Consulte a opção mais adequada ao porte do seu pet."],
    ["Pelagem", "Descreva o cuidado que procura."],
    ["Horário", "Combine a visita antes de sair."],
  ],
  faqs: [
    [
      "Como consultar valores?",
      "Entre em contato com o estabelecimento para obter os valores atualizados.",
    ],
    [
      "Posso reservar pelo site?",
      "Não. O horário é combinado diretamente com o estabelecimento.",
    ],
    [
      "Onde fica?",
      "Confira as informações na página de contato e confirme antes de sair.",
    ],
  ],
  mark: "PP",
  phoneNumber: "5551999911632",
  addressConfirmed: false,
};
export const mapUrl = business.addressConfirmed
  ? "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      business.name + ", " + business.address + ", Cachoeirinha, RS, Brasil",
    )
  : null;
export const links: [string, string][] = [
  ["/", "Início"],
  ["/" + business.route, business.listing],
  ["/sobre", "Sobre"],
  ["/contato", "Contato"],
];
