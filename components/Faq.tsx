type Pergunta = {
  q: string;
  a: string;
  destaque?: boolean;
  badge?: string;
};

const perguntas: Pergunta[] = [
  {
    q: "Vocês atendem qual região?",
    a: "Atendemos Belém e região metropolitana via iFood ou WhatsApp. Pra confirmar se entregamos no seu bairro, manda mensagem no WhatsApp com o endereço.",
  },
  {
    q: "Qual o pedido mínimo?",
    a: "Pelo iFood o pedido mínimo é R$ 20. No WhatsApp dá pra combinar valores e quantidades direto com a gente.",
  },
  {
    q: "Como faço pra encomendar pra uma festa?",
    a: "Manda mensagem no WhatsApp com a data, quantidade e sabores. A gente recomenda encomendar com pelo menos 1 dia de antecedência pra garantir tudo fresquinho.",
  },
  {
    q: "Posso escolher os sabores do Kit Festa?",
    a: "Sim! No Kit Festa Simples você escolhe 1 sabor pras 120 unidades. No Kit Festa Mix dá pra misturar até 6 sabores diferentes.",
  },
  {
    q: "Quais formas de pagamento aceitam?",
    a: "Pelo iFood aceitamos todas as formas que a plataforma oferece (cartão, Pix, dinheiro na entrega). Pelo WhatsApp combinamos no momento — Pix, cartão na entrega ou dinheiro.",
  },
  {
    q: "Vocês vendem mini salgados congelados pra revenda?",
    a: "Sim, temos mini salgados congelados saindo direto da nossa fábrica, com preço de atacado. Veja a seção 'Revenda' acima e fale com a gente no WhatsApp pra saber mais.",
    destaque: true,
    badge: "Para revendedores",
  },
];

export function Faq() {
  const schemaFaq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: perguntas.map((p) => ({
      "@type": "Question",
      name: p.q,
      acceptedAnswer: { "@type": "Answer", text: p.a },
    })),
  };

  return (
    <section id="faq" className="bg-white py-16 md:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFaq) }}
      />
      <div className="mx-auto max-w-3xl px-4">
        <div className="text-center">
          <span className="font-display text-sm font-bold uppercase tracking-wider text-brand-red">
            Perguntas frequentes
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
            A gente já respondeu pra você.
          </h2>
          <p className="mt-3 text-foreground/70">
            Ainda assim, qualquer dúvida é só chamar no WhatsApp.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {perguntas.map((p, i) => (
            <details
              key={p.q}
              name="faq"
              open={i === 0}
              className={`faq-item group relative rounded-2xl border transition ${
                p.destaque
                  ? "border-2 border-brand-red bg-brand-yellow/15 shadow-md shadow-brand-red/10"
                  : "border-brand-red/10 bg-brand-cream hover:border-brand-red/20"
              }`}
            >
              {p.badge && (
                <span className="absolute -top-2.5 left-5 z-10 rounded-full bg-brand-red px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-md">
                  {p.badge}
                </span>
              )}
              <summary className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left marker:hidden [&::-webkit-details-marker]:hidden">
                <span className={`font-semibold ${p.destaque ? "text-brand-red-dark" : "text-foreground"}`}>
                  {p.q}
                </span>
                <svg
                  className="faq-chevron h-5 w-5 shrink-0 text-brand-red transition-transform duration-300"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </summary>
              <p className="px-5 pb-5 text-sm leading-relaxed text-foreground/75">
                {p.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
