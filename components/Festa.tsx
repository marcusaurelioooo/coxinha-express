import Image from "next/image";
import { whatsappLink } from "@/lib/site";

const beneficios = [
  { texto: "120 unidades para reunir a galera" },
  { texto: "Refri 2 litros incluso no kit" },
  { texto: "Até 6 sabores diferentes" },
  { texto: "Entrega rápida e crocante" },
];

export function Festa() {
  return (
    <section
      id="festa"
      className="relative overflow-hidden bg-brand-yellow py-16 md:py-20"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 30%, var(--brand-red) 3px, transparent 3px), radial-gradient(circle at 85% 70%, var(--brand-red) 3px, transparent 3px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="group relative aspect-[3/4] overflow-hidden rounded-3xl shadow-2xl ring-4 ring-brand-red/20">
            <Image
              src="/produtos/IMG_2006.jpg"
              alt="Kit Festa Coxinha Express - 120 mini salgados + refrigerante"
              fill
              loading="lazy"
              quality={70}
              sizes="(max-width: 768px) 100vw, 500px"
              style={{ objectPosition: "center 50%" }}
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] group-active:scale-[1.03]"
            />
            <div className="absolute left-4 top-4 z-10 rounded-full bg-brand-red px-4 py-2 text-sm font-bold uppercase text-white shadow-lg">
              Mais pedido
            </div>
          </div>

          <div className="text-center md:text-left">
            <span className="inline-block rounded-full bg-brand-red px-4 py-1 text-sm font-bold uppercase text-white">
              Pra sua festa
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-brand-red-dark sm:text-4xl md:text-5xl">
              Vai ter festa? A gente leva o mini salgado.
            </h2>
            <p className="mt-4 text-lg text-foreground/80">
              Kit Festa com 120 salgadinhos + refri 2L. Escolha 1 sabor ou
              misture até 6. Aniversário, encontro, jogo, reunião — qualquer
              ocasião combina.
            </p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {beneficios.map((b) => (
                <li
                  key={b.texto}
                  className="flex items-start gap-2 rounded-xl bg-white/90 p-3 text-left shadow-sm"
                >
                  <svg
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand-red"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-sm font-semibold text-foreground">
                    {b.texto}
                  </span>
                </li>
              ))}
            </ul>

            <a
              href={whatsappLink(
                "Olá! Quero encomendar um Kit Festa da Coxinha Express. Pode me passar mais detalhes?"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-brand-red px-8 py-4 font-bold text-white shadow-xl transition hover:scale-105 hover:bg-brand-red-dark"
            >
              Encomendar Kit Festa no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
