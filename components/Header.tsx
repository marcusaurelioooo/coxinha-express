import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { href: "#cardapio", label: "Cardápio" },
  { href: "#festa", label: "Pra sua festa" },
  { href: "#galeria", label: "Galeria" },
  { href: "#revenda", label: "Revenda" },
  { href: "#faq", label: "Dúvidas" },
  { href: "#contato", label: "Contato" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 shrink-0 border-b-2 border-brand-red/10 bg-white text-brand-red shadow-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5">
        <Link href="#hero" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Coxinha Express"
            width={80}
            height={96}
            priority
            className="h-16 w-auto drop-shadow-md sm:h-20"
          />
          <span className="font-display text-2xl font-bold leading-[1.05] sm:text-3xl">
            <span className="text-brand-red">Coxinha</span>
            <br />
            <span className="text-brand-yellow-dark">Express</span>
          </span>
        </Link>

        <nav className="hidden gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative font-semibold text-brand-red transition-colors duration-200 hover:text-brand-red-dark"
            >
              {link.label}
              <span
                aria-hidden
                className="absolute left-0 -bottom-1 h-[2px] w-full origin-left scale-x-0 rounded-full bg-brand-red transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <details className="menu-mobile md:hidden">
          <summary
            aria-label="Menu"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-brand-red marker:hidden [&::-webkit-details-marker]:hidden"
          >
            <svg
              className="block menu-icon-open"
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
            <svg
              className="hidden menu-icon-close"
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </summary>

          <nav className="absolute right-0 top-full w-[50vw] min-w-[220px] rounded-bl-2xl border-l-4 border-b border-brand-red/20 bg-white shadow-2xl">
            <ul className="flex flex-col px-4 py-2">
              {navLinks.map((link) => (
                <li key={link.href} className="border-b border-brand-red/5 last:border-b-0">
                  <a
                    href={link.href}
                    className="block py-4 text-lg font-semibold text-brand-red hover:text-brand-red-dark"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </details>
      </div>
    </header>
  );
}
