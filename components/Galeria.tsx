"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

type FotoGaleria = {
  src: string;
  alt: string;
  pos?: string;
};

const fotos: FotoGaleria[] = [
  {
    src: "/produtos/IMG_2020.jpg",
    alt: "Cones de mini salgados com refrigerantes Fanta, Coca e Tuchaua",
    pos: "center 30%",
  },
  {
    src: "/produtos/IMG_2011.jpg",
    alt: "Kit Festa com Tuchaua 2L",
    pos: "center 35%",
  },
  {
    src: "/produtos/IMG_2022.jpg",
    alt: "Cone aberto de mini salgados com refrigerante Garoto",
    pos: "center 70%",
  },
  {
    src: "/produtos/17de1b14-5381-48de-a69a-2681b37c0f61.jpg",
    alt: "Cone individual com Guaraná Tuchaua lata",
    pos: "center",
  },
  {
    src: "/produtos/IMG_1999.jpg",
    alt: "Kit Festa com Coca-Cola 2L",
    pos: "center 40%",
  },
  {
    src: "/produtos/a9642f78-aee8-4817-913d-6f32cb75f570.jpg",
    alt: "Cone individual com Coca-Cola lata",
    pos: "center",
  },
  {
    src: "/produtos/IMG_2006.jpg",
    alt: "Kit Festa aberto com Coca-Cola 2L",
    pos: "center 50%",
  },
  {
    src: "/produtos/IMG_1985.jpg",
    alt: "Kit Festa aberto com molho",
    pos: "center 60%",
  },
  {
    src: "/produtos/IMG_1992.jpg",
    alt: "Cone close-up de mini salgados Coxinha Express",
    pos: "center 75%",
  },
];

export function Galeria() {
  const fotosLoop = [...fotos, ...fotos];
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        track.style.animationPlayState = entry.isIntersecting
          ? "running"
          : "paused";
      },
      { threshold: 0 }
    );

    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="galeria" className="overflow-hidden bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <span className="font-display text-sm font-bold uppercase tracking-wider text-brand-red">
          Galeria
        </span>
        <h2 className="mt-2 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
          Tudo crocante, tudo fresquinho.
        </h2>
        <p className="mt-3 text-foreground/70">
          Uma volta pelo nosso cardápio em fotos.
        </p>
      </div>

      <div
        className="carousel-wrapper relative mt-10"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
        }}
      >
        <div ref={trackRef} className="carousel-track">
          {fotosLoop.map((foto, i) => (
            <div
              key={`${foto.src}-${i}`}
              className="group relative aspect-square w-[260px] shrink-0 overflow-hidden rounded-2xl shadow-md ring-1 ring-black/5 sm:w-[280px]"
            >
              <Image
                src={foto.src}
                alt={foto.alt}
                fill
                sizes="280px"
                quality={70}
                loading="lazy"
                style={{ objectPosition: foto.pos ?? "center" }}
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-110 group-active:scale-110"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
