"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

type Status = {
  aberto: boolean;
  texto: string;
};

function calcularStatus(agora: Date): Status {
  const dia = agora.getDay();
  const ehDomingo = dia === 0;
  const horarioHoje = ehDomingo ? site.horario.domingo : site.horario.semana;

  const [abreH, abreM] = horarioHoje.abre.split(":").map(Number);
  const [fechaH, fechaM] = horarioHoje.fecha.split(":").map(Number);
  const minutosAgora = agora.getHours() * 60 + agora.getMinutes();
  const minutosAbre = abreH * 60 + abreM;
  const minutosFecha = fechaH * 60 + fechaM;

  if (minutosAgora >= minutosAbre && minutosAgora < minutosFecha) {
    return { aberto: true, texto: `Aberto agora · até ${horarioHoje.fecha}` };
  }

  if (minutosAgora < minutosAbre) {
    return { aberto: false, texto: `Fechado · abre hoje ${horarioHoje.abre}` };
  }

  const proxDia = (dia + 1) % 7;
  const horarioAmanha =
    proxDia === 0 ? site.horario.domingo : site.horario.semana;
  return {
    aberto: false,
    texto: `Fechado · abre amanhã ${horarioAmanha.abre}`,
  };
}

export function HoraStatus() {
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    const update = () => setStatus(calcularStatus(new Date()));
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);

  if (!status) return null;

  return (
    <span
      className={`inline-flex items-center gap-2.5 rounded-full px-5 py-2 text-sm font-bold uppercase tracking-wide shadow-lg ring-2 sm:text-base ${
        status.aberto
          ? "bg-green-500 text-white ring-green-300"
          : "bg-brand-yellow text-brand-red-dark ring-brand-yellow-dark"
      }`}
    >
      <span className="relative flex h-3 w-3" aria-hidden="true">
        <span
          className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
            status.aberto ? "bg-green-300" : "bg-brand-red"
          }`}
        />
        <span
          className={`relative inline-flex h-3 w-3 rounded-full ${
            status.aberto ? "bg-white" : "bg-brand-red"
          }`}
        />
      </span>
      {status.texto}
    </span>
  );
}
