import { whatsappLink } from "@/lib/site";

const vantagens = [
  {
    titulo: "Sabor que vem de fábrica",
    texto: "Produção própria, qualidade controlada, preço competitivo.",
  },
  {
    titulo: "Aumente seu faturamento",
    texto: "Margem boa para o seu negócio, salgado que vende sozinho.",
  },
  {
    titulo: "Variedade de sabores",
    texto: "Coxinha, kibe, bolinha, esfiha e mais. Tudo congelado.",
  },
  {
    titulo: "Logística para Belém e região",
    texto: "Entrega organizada para o seu ponto de revenda.",
  },
];

export function Revenda() {
  return (
    <section
      id="revenda"
      className="relative overflow-hidden bg-neutral-900 py-20 text-white md:py-24"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 30% 30%, var(--brand-yellow) 1.5px, transparent 1.5px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-4">
        <div className="text-center">
          <span className="inline-block rounded-full bg-brand-red px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
            Para revendedores
          </span>
          <h2 className="mt-6 font-display text-2xl font-extrabold leading-[1.15] sm:text-3xl md:text-4xl">
            Aumente seu faturamento
            <span className="mt-2 block text-brand-yellow">
              revendendo nossos salgados
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            Lanchonete, mercadinho, cantina, evento — leve o sabor da Coxinha
            Express para o seu negócio. Salgados congelados direto da fábrica,
            com preço de atacado.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-3xl gap-5 sm:grid-cols-2">
          {vantagens.map((v) => (
            <div
              key={v.titulo}
              data-fx="lift-dark"
              className="rounded-2xl border-l-4 border-brand-yellow bg-white/[0.04] p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.03] hover:bg-white/[0.08] hover:shadow-[0_0_28px_rgba(255,202,40,0.35)] active:-translate-y-1 active:scale-[1.03] active:bg-white/[0.08] active:shadow-[0_0_28px_rgba(255,202,40,0.35)]"
            >
              <h3 className="font-display text-base font-bold text-brand-yellow sm:text-lg">
                {v.titulo}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/85">
                {v.texto}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={whatsappLink(
              "Olá! Tenho interesse em revender os salgados da Coxinha Express. Pode me passar mais detalhes sobre como funciona?"
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-yellow px-8 py-4 font-bold text-neutral-900 shadow-xl transition hover:scale-105 hover:bg-brand-yellow-dark"
          >
            Quero ser um revendedor
          </a>
          <p className="mt-3 text-xs text-white/60">
            Atendimento via WhatsApp · resposta rápida
          </p>
        </div>
      </div>
    </section>
  );
}
