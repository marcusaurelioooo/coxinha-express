import { site } from "@/lib/site";

export function SchemaLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: site.nome,
    description: site.descricao,
    image: "/produtos/IMG_2020.jpg",
    url: "https://coxinhaexpress.com.br",
    telephone: `+55${site.contato.whatsapp}`,
    priceRange: "$",
    servesCuisine: ["Brazilian", "Mini Salgados", "Churros"],
    address: {
      "@type": "PostalAddress",
      streetAddress: site.endereco.rua,
      addressLocality: site.endereco.cidade,
      addressRegion: site.endereco.estado,
      addressCountry: "BR",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: site.horario.semana.abre,
        closes: site.horario.semana.fecha,
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: site.horario.domingo.abre,
        closes: site.horario.domingo.fecha,
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      reviewCount: "100",
      bestRating: "5",
      worstRating: "1",
    },
    sameAs: [site.redesSociais.instagram],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
