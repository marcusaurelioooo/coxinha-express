import type { Metadata, Viewport } from "next";
import { Poppins, Archivo_Black } from "next/font/google";
import { SchemaLd } from "@/components/SchemaLd";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "600", "800"],
  display: "swap",
});

const display = Archivo_Black({
  variable: "--font-display-font",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Coxinha Express — Mini Salgados e Churros em Belém",
  description:
    "Mini salgados e churros pra você ou pra sua festa! Delivery em Belém (Marco). Peça pelo iFood ou WhatsApp.",
  keywords: [
    "coxinha",
    "mini salgados",
    "churros",
    "delivery",
    "Belém",
    "Marco",
    "festa",
    "kit festa",
  ],
  openGraph: {
    title: "Coxinha Express — Mini Salgados e Churros em Belém",
    description:
      "Mini salgados e churros pra você ou pra sua festa! Delivery em Belém.",
    type: "website",
    locale: "pt_BR",
  },
};

export const viewport: Viewport = {
  themeColor: "#e30613",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${poppins.variable} ${display.variable} antialiased`}
    >
      <head>
        <meta httpEquiv="Cache-Control" content="no-cache, no-store, must-revalidate" />
        <meta httpEquiv="Pragma" content="no-cache" />
        <meta httpEquiv="Expires" content="0" />
        <SchemaLd />
        <script
          dangerouslySetInnerHTML={{
            __html: `
(function(){
  var DURATION = 5000;
  var HEADER = 90;
  function ease(t){ return 1 - Math.pow(1-t, 4); }
  var animFrame = null;
  document.addEventListener('click', function(e){
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
    var t = e.target;
    var link = t && t.closest && t.closest('a[href^="#"]');
    if (!link) return;
    var href = link.getAttribute('href');
    if (!href || href === '#') return;
    var id = href.slice(1);
    var el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    var p = link.parentElement;
    while (p) {
      if (p.tagName === 'DETAILS' && p.open) p.open = false;
      p = p.parentElement;
    }
    var startY = window.scrollY;
    var targetY = Math.max(0, el.getBoundingClientRect().top + startY - HEADER);
    var distance = targetY - startY;
    if (Math.abs(distance) < 4) return;
    var prev = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';
    var startTime = null;
    if (animFrame) cancelAnimationFrame(animFrame);
    function step(now){
      if (startTime === null) startTime = now;
      var progress = Math.min((now - startTime) / DURATION, 1);
      window.scrollTo(0, startY + distance * ease(progress));
      if (progress < 1) {
        animFrame = requestAnimationFrame(step);
      } else {
        animFrame = null;
        document.documentElement.style.scrollBehavior = prev;
        try { history.pushState(null, '', href); } catch(_){}
      }
    }
    animFrame = requestAnimationFrame(step);
  }, true);
})();

// Mobile: ao rolar a página, cards com data-fx="lift" ganham efeito de "vida" quando aparecem
(function(){
  if (typeof IntersectionObserver === 'undefined') return;
  function init() {
    var els = document.querySelectorAll('[data-fx]');
    if (!els.length) return;
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (entry.isIntersecting) entry.target.classList.add('is-in-view');
        else entry.target.classList.remove('is-in-view');
      });
    }, { threshold: 0.4, rootMargin: '0px 0px -10% 0px' });
    els.forEach(function(el){ io.observe(el); });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
`,
          }}
        />
      </head>
      <body className="min-h-[100dvh] flex flex-col bg-brand-cream text-foreground">
        {children}
      </body>
    </html>
  );
}
