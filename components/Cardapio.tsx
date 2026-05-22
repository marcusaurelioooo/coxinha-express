import Image from "next/image";
import { cardapio } from "@/lib/menu";
import { site, whatsappLink } from "@/lib/site";

export function Cardapio() {
  return (
    <section id="cardapio" className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <span className="font-display text-sm font-bold uppercase tracking-wider text-brand-red">
            Cardápio
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
            Escolha o seu favorito
          </h2>
          <p className="mt-3 text-foreground/70">
            Confira o cardápio completo e peça pelo iFood ou WhatsApp.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {cardapio.map((categoria) => (
            <article
              key={categoria.id}
              data-fx="lift"
              className={`group overflow-hidden rounded-3xl border-2 transition duration-300 hover:-translate-y-1 hover:shadow-xl active:-translate-y-1 active:shadow-xl ${
                categoria.destaque
                  ? "border-brand-yellow bg-gradient-to-br from-brand-yellow/10 to-brand-cream"
                  : "border-brand-red/10 bg-brand-cream"
              }`}
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={categoria.imagem}
                  alt={categoria.nome}
                  fill
                  loading="lazy"
                  quality={70}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{ objectPosition: categoria.imagemPos }}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] group-active:scale-[1.03]"
                />
                {categoria.destaque && (
                  <span className="absolute right-3 top-3 z-10 rounded-full bg-brand-red px-3 py-1 text-xs font-bold uppercase text-white shadow-lg">
                    Mais pedido
                  </span>
                )}
              </div>

              <div className="p-6">
                <div className="mb-4">
                  <h3 className="font-display text-2xl font-extrabold text-brand-red">
                    {categoria.nome}
                  </h3>
                  <p className="mt-1 text-sm text-foreground/70">
                    {categoria.descricao}
                  </p>
                </div>

                <ul className="space-y-3">
                  {categoria.itens.map((item) => (
                    <li
                      key={item.nome}
                      className="rounded-xl bg-white p-4 shadow-sm"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="font-bold text-foreground">
                          {item.nome}
                        </h4>
                        <span className="shrink-0 rounded-full bg-brand-red/10 px-2 py-0.5 text-xs font-semibold text-brand-red">
                          Serve {item.serve}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-foreground/70">
                        {item.descricao}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <a
            href={site.contato.ifood}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-red px-6 py-3 font-bold text-white shadow-lg transition hover:scale-105 hover:bg-brand-red-dark"
          >
            Ver cardápio completo no iFood
          </a>
          <a
            href={whatsappLink("Olá! Quero pedir pelo WhatsApp.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-green-600 px-6 py-3 font-bold text-green-600 transition hover:bg-green-600 hover:text-white"
          >
            Pedir no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
