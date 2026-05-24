export const site = {
  nome: "Coxinha Express",
  slogan: "Mini salgados e churros pra você ou pra sua festa!",
  descricao:
    "Estoque e entrega de mini salgados e churros em Belém. Coxinhas crocantes por fora, recheadas com sabor por dentro.",
  endereco: {
    rua: "Av. Rômulo Maiorana, H. 3",
    bairro: "Marco",
    cidade: "Belém",
    estado: "PA",
  },
  horario: {
    semana: { dias: "Seg a Sáb", abre: "09:00", fecha: "20:00" },
    domingo: { dias: "Dom e feriados", abre: "10:00", fecha: "19:00" },
  },
  contato: {
    whatsapp: "5591980748269",
    whatsappFormatado: "(91) 98074-8269",
    fixo: "(91) 3236-3798",
    fixoLink: "tel:+559132363798",
    ifood:
      "https://www.ifood.com.br/delivery/belem-pa/coxinha-express-marco/a6708ae3-21f4-407a-ba7a-346943d6ede4",
  },
  redesSociais: {
    instagram: "https://instagram.com/coxinhaexpress.matriz",
  },
  mapa: {
    embedUrl:
      "https://www.google.com/maps?q=Av.+R%C3%B4mulo+Maiorana,+H+3,+Marco,+Bel%C3%A9m+-+PA&output=embed",
    linkUrl:
      "https://www.google.com/maps/search/?api=1&query=Av.+R%C3%B4mulo+Maiorana,+H+3,+Marco,+Bel%C3%A9m+-+PA",
  },
};

export function whatsappLink(mensagem: string) {
  const texto = encodeURIComponent(mensagem);
  return `https://wa.me/${site.contato.whatsapp}?text=${texto}`;
}
