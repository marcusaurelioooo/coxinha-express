import Image from "next/image";
import type { ReactNode } from "react";
import { site, whatsappLink } from "@/lib/site";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-7 w-7">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-7 w-7">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

type Canal = {
  titulo: string;
  subtitulo: string;
  detalhe: string;
  href: string;
  visual: ReactNode;
  destaque?: boolean;
};

const canais: Canal[] = [
  {
    titulo: "WhatsApp",
    subtitulo: "Pedido rapidinho pelo chat",
    detalhe: site.contato.whatsappFormatado,
    href: whatsappLink("Olá! Quero fazer um pedido na Coxinha Express."),
    visual: (
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-500 text-white shadow-md">
        <WhatsAppIcon />
      </div>
    ),
  },
  {
    titulo: "iFood",
    subtitulo: "Cardápio completo e delivery",
    detalhe: "Avaliação 4.8",
    href: site.contato.ifood,
    destaque: true,
    visual: (
      <Image
        src="/ifood-logo.PNG"
        alt="iFood"
        width={56}
        height={56}
        className="h-14 w-14 rounded-2xl shadow-md"
      />
    ),
  },
  {
    titulo: "Telefone fixo",
    subtitulo: "Atendimento direto na loja",
    detalhe: site.contato.fixo,
    href: site.contato.fixoLink,
    visual: (
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-neutral-700 text-white shadow-md">
        <PhoneIcon />
      </div>
    ),
  },
];

export function Contato() {
  return (
    <section id="contato" className="bg-brand-cream py-16 md:py-20">
      <div className="mx-auto max-w-5xl px-4 text-center">
        <span className="font-display text-sm font-bold uppercase tracking-wider text-brand-red">
          Contato
        </span>
        <h2 className="mt-2 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
          Bateu fome? Bora pedir.
        </h2>
        <p className="mt-3 text-foreground/70">
          Escolha o canal que preferir. A gente responde rapidinho.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {canais.map((canal) => (
            <a
              key={canal.titulo}
              href={canal.href}
              target={canal.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              data-fx="lift"
              className={`group relative flex flex-col items-center rounded-2xl border-2 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl active:-translate-y-1 active:shadow-xl ${
                canal.destaque
                  ? "border-brand-red shadow-lg shadow-brand-red/15 ring-1 ring-brand-red/10"
                  : "border-transparent shadow-md hover:border-brand-red/20 active:border-brand-red/20"
              }`}
            >
              {canal.destaque && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand-red px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-md">
                  Mais usado
                </span>
              )}
              {canal.visual}
              <h3 className="mt-4 font-display text-xl font-bold text-foreground">
                {canal.titulo}
              </h3>
              <p className="mt-1 text-sm text-foreground/60">{canal.subtitulo}</p>
              <p className="mt-3 font-semibold text-brand-red">{canal.detalhe}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
