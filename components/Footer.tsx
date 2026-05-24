import Image from "next/image";
import { site } from "@/lib/site";

const redes = [
  {
    nome: "Instagram",
    href: site.redesSociais.instagram,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.2.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.2.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2-.1-1.2-.1-1.6-.1-4.8s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4 1.2-.1 1.6-.1 4.8-.1zm0 6.3a3.5 3.5 0 100 7 3.5 3.5 0 000-7zm5-.8a.8.8 0 100-1.6.8.8 0 000 1.6zM12 14a2 2 0 110-4 2 2 0 010 4z" />
      </svg>
    ),
  },
];

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-4 w-4 shrink-0 text-brand-yellow">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4 shrink-0 text-brand-yellow">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

export function Footer() {
  const ano = new Date().getFullYear();

  return (
    <footer className="shrink-0 bg-neutral-900 text-white">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <Image
                src="/logo.png"
                alt="Coxinha Express"
                width={48}
                height={56}
                className="h-12 w-auto drop-shadow"
              />
              <span className="font-display text-xl font-bold leading-tight">
                <span className="text-white">Coxinha</span>
                <br />
                <span className="text-brand-yellow">Express</span>
              </span>
            </div>
            <p className="mt-4 text-sm text-white/70">
              Mini salgados e churros direto da fábrica para sua casa. Belém — PA.
            </p>
          </div>

          <div>
            <h3 className="font-display text-base font-bold uppercase tracking-wider text-brand-yellow">
              Contato
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-white/80">
              <li className="flex items-start gap-2">
                <ChatIcon />
                <span>WhatsApp: {site.contato.whatsappFormatado}</span>
              </li>
              <li className="flex items-start gap-2">
                <PhoneIcon />
                <span>Fixo: {site.contato.fixo}</span>
              </li>
              <li className="flex items-start gap-2">
                <PinIcon />
                <span>
                  {site.endereco.rua}
                  <br />
                  {site.endereco.bairro} — {site.endereco.cidade}/
                  {site.endereco.estado}
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-bold uppercase tracking-wider text-brand-yellow">
              Horário
            </h3>
            <ul className="mt-3 space-y-1 text-sm text-white/80">
              <li>
                <strong>{site.horario.semana.dias}:</strong>{" "}
                {site.horario.semana.abre} às {site.horario.semana.fecha}
              </li>
              <li>
                <strong>{site.horario.domingo.dias}:</strong>{" "}
                {site.horario.domingo.abre} às {site.horario.domingo.fecha}
              </li>
            </ul>

            <h3 className="mt-6 font-display text-base font-bold uppercase tracking-wider text-brand-yellow">
              Redes sociais
            </h3>
            <div className="mt-3 flex gap-3">
              {redes.map((rede) => (
                <a
                  key={rede.nome}
                  href={rede.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={rede.nome}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-brand-yellow hover:text-neutral-900"
                >
                  {rede.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/60">
          © {ano} Coxinha Express. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
