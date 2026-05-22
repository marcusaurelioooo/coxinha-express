import { site } from "@/lib/site";

function PinIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function ClockIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

export function Onde() {
  return (
    <section id="onde" className="bg-brand-cream py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <span className="font-display text-sm font-bold uppercase tracking-wider text-brand-red">
            Onde estamos
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
            Passe para pegar ou peça delivery
          </h2>
          <p className="mt-3 text-foreground/70">
            Estamos no Marco, em Belém. Atendemos toda a região por delivery.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl border-2 border-brand-red/10 shadow-md">
            <iframe
              src={site.mapa.embedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "320px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Coxinha Express"
            />

            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <div className="absolute left-1/2 -top-14 -translate-x-1/2 whitespace-nowrap rounded-lg bg-brand-red px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-xl">
                  Estamos aqui
                  <span
                    aria-hidden
                    className="absolute left-1/2 -bottom-1 h-3 w-3 -translate-x-1/2 rotate-45 bg-brand-red"
                  />
                </div>

                <span className="relative flex h-12 w-12 items-center justify-center">
                  <span
                    className="absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-60"
                    style={{ animation: "ping 2.5s cubic-bezier(0, 0, 0.2, 1) infinite" }}
                  />
                  <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-brand-red text-white shadow-xl ring-4 ring-white">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-5">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <PinIcon className="mt-1 h-6 w-6 shrink-0 text-brand-red" />
                <div>
                  <h3 className="font-display text-lg font-bold text-brand-red">
                    Endereço
                  </h3>
                  <p className="mt-1 text-foreground/80">
                    {site.endereco.rua}
                    <br />
                    {site.endereco.bairro} — {site.endereco.cidade}/
                    {site.endereco.estado}
                  </p>
                  <a
                    href={site.mapa.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-sm font-semibold text-brand-red underline underline-offset-2 hover:text-brand-red-dark"
                  >
                    Abrir no Google Maps →
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <ClockIcon className="mt-1 h-6 w-6 shrink-0 text-brand-red" />
                <div>
                  <h3 className="font-display text-lg font-bold text-brand-red">
                    Horário de funcionamento
                  </h3>
                  <ul className="mt-2 space-y-1 text-foreground/80">
                    <li>
                      <strong>{site.horario.semana.dias}:</strong>{" "}
                      {site.horario.semana.abre} às {site.horario.semana.fecha}
                    </li>
                    <li>
                      <strong>{site.horario.domingo.dias}:</strong>{" "}
                      {site.horario.domingo.abre} às{" "}
                      {site.horario.domingo.fecha}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
