import Image from "next/image";
import type { ReactNode } from "react";

function FactoryIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">
      <path d="M3 21V9l5 3V9l5 3V9l5 3v9z" />
      <path d="M9 21v-4h2v4M14 21v-4h2v4" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6" aria-hidden="true">
      <path d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7L12 17.8 5.7 21.2l1.7-7L2 9.5l7.1-.6z" />
    </svg>
  );
}

type Destaque = {
  titulo: string;
  texto: string;
  icon: ReactNode;
};

const destaques: Destaque[] = [
  {
    titulo: "Fábrica própria",
    texto: "Sabor que vem direto da produção, sem intermediário.",
    icon: <FactoryIcon />,
  },
  {
    titulo: "Pra todo momento",
    texto: "Da fome no meio da tarde à festa da família.",
    icon: <ClockIcon />,
  },
  {
    titulo: "Nota 4.8 no iFood",
    texto: "Avaliação consistente de quem já provou.",
    icon: <StarIcon />,
  },
];

export function Sobre() {
  return (
    <section id="sobre" className="bg-brand-cream py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="group relative aspect-[3/4] overflow-hidden rounded-3xl shadow-xl ring-4 ring-brand-yellow/30">
            <Image
              src="/produtos/IMG_2022.jpg"
              alt="Cone aberto de mini salgados Coxinha Express com refrigerante"
              fill
              loading="lazy"
              quality={70}
              sizes="(max-width: 768px) 100vw, 500px"
              style={{ objectPosition: "center 70%" }}
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] group-active:scale-[1.03]"
            />
          </div>

          <div>
            <span className="font-display text-sm font-bold uppercase tracking-wider text-brand-red">
              Sobre a gente
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              Mini salgado bom faz festa virar lembrança.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-foreground/80">
              Na <strong className="text-brand-red">Coxinha Express</strong>,
              preparamos mini salgados e churros para você curtir do seu jeito: uma
              porção para matar a vontade ou um kit gigante para reunir a
              família e os amigos. Tudo crocante, fresquinho e entregue
              rapidinho na sua casa em Belém.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {destaques.map((card) => (
                <div
                  key={card.titulo}
                  data-fx="lift"
                  className="group rounded-2xl border-l-4 border-brand-red bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-red/10 active:-translate-y-1 active:shadow-lg active:shadow-brand-red/10"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-red to-brand-red-dark text-white shadow-md ring-4 ring-brand-red/10 transition-transform duration-300 group-hover:scale-110 group-active:scale-110">
                    {card.icon}
                  </div>
                  <h3 className="mt-3 font-display text-base font-bold text-brand-red">
                    {card.titulo}
                  </h3>
                  <p className="mt-1 text-xs text-foreground/70">
                    {card.texto}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
