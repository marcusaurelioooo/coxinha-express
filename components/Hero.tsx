import Image from "next/image";
import { site, whatsappLink } from "@/lib/site";
import { HoraStatus } from "@/components/HoraStatus";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-br from-brand-red via-brand-red to-brand-red-dark text-white"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, white 2px, transparent 2px), radial-gradient(circle at 80% 60%, white 2px, transparent 2px)",
          backgroundSize: "60px 60px, 90px 90px",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-2 md:items-center md:py-20">
        <div className="text-center md:text-left">
          <div className="hero-enter hero-enter-1 flex justify-center md:justify-start">
            <span className="inline-block rounded-full bg-brand-yellow px-4 py-1 text-sm font-bold text-brand-red-dark">
              Delivery em Belém · Marco
            </span>
          </div>
          <h1 className="hero-enter hero-enter-2 mt-4 font-display text-4xl font-extrabold leading-[1.25] sm:text-5xl md:text-6xl">
            Crocante por fora,{" "}
            <span className="text-brand-yellow">recheado de sabor</span> por
            dentro.
          </h1>
          <p className="hero-enter hero-enter-3 mt-4 text-lg text-white/90 sm:text-xl">
            {site.slogan}
          </p>

          <div className="hero-enter hero-enter-4 mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
            <a
              href={site.contato.ifood}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-yellow px-6 py-3 font-bold text-brand-red-dark shadow-lg transition hover:scale-105 hover:bg-brand-yellow-dark"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
              </svg>
              Peça pelo iFood
            </a>
            <a
              href={whatsappLink(
                "Olá! Quero fazer um pedido na Coxinha Express."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-green-600 shadow-lg transition hover:scale-105 hover:bg-brand-cream"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              Pedir no WhatsApp
            </a>
          </div>

          <div className="hero-enter hero-enter-5 mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/85 md:justify-start">
            <span className="flex items-center gap-1.5">
              <svg className="h-4 w-4 text-brand-yellow" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7L12 17.8 5.7 21.2l1.7-7L2 9.5l7.1-.6z" />
              </svg>
              <strong>4.8</strong> no iFood
            </span>
            <span>Direto da fábrica</span>
            <span>Entrega rápida</span>
          </div>
        </div>

        <div className="hero-enter hero-enter-6 relative flex flex-col items-center gap-4">
          <HoraStatus />
          <div className="group relative h-[400px] w-[300px] overflow-hidden rounded-3xl shadow-2xl ring-4 ring-brand-yellow/40 sm:h-[460px] sm:w-[345px] md:h-[520px] md:w-[390px]">
            <Image
              src="/produtos/IMG_2020.jpg"
              alt="Cones de mini salgados Coxinha Express com refrigerantes"
              fill
              priority
              quality={75}
              sizes="(max-width: 768px) 300px, 390px"
              style={{ objectPosition: "center 30%" }}
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] group-active:scale-[1.03]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
