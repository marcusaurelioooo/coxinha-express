"use client";

import { useEffect } from "react";

const DURATION_MS = 5000;
const HEADER_OFFSET = 90;

// easeOutQuart: começa veloz, freia bastante perto do destino
function easeOutQuart(t: number) {
  return 1 - Math.pow(1 - t, 4);
}

export function SmoothScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animFrame: number | null = null;
    const htmlEl = document.documentElement;

    function fecharDetails(link: HTMLAnchorElement) {
      let el: HTMLElement | null = link;
      while (el) {
        if (el.tagName === "DETAILS" && (el as HTMLDetailsElement).open) {
          (el as HTMLDetailsElement).open = false;
        }
        el = el.parentElement;
      }
    }

    function handleClick(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
      const target = e.target as HTMLElement;
      const link = target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;

      const href = link.getAttribute("href");
      if (!href || href === "#") return;

      const id = href.slice(1);
      const el = document.getElementById(id);
      if (!el) return;

      e.preventDefault();
      e.stopPropagation();
      fecharDetails(link);

      // Desliga o smooth do CSS temporariamente pra não brigar com nosso JS
      const prevBehavior = htmlEl.style.scrollBehavior;
      htmlEl.style.scrollBehavior = "auto";

      setTimeout(() => {
        const startY = window.scrollY;
        const targetY = Math.max(
          0,
          el.getBoundingClientRect().top + startY - HEADER_OFFSET
        );

        if (reducedMotion) {
          window.scrollTo(0, targetY);
          htmlEl.style.scrollBehavior = prevBehavior;
          history.pushState(null, "", href);
          return;
        }

        const distance = targetY - startY;
        if (Math.abs(distance) < 4) {
          htmlEl.style.scrollBehavior = prevBehavior;
          return;
        }

        let startTime: number | null = null;

        if (animFrame !== null) cancelAnimationFrame(animFrame);

        function step(now: number) {
          if (startTime === null) startTime = now;
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / DURATION_MS, 1);
          window.scrollTo(0, startY + distance * easeOutQuart(progress));
          if (progress < 1) {
            animFrame = requestAnimationFrame(step);
          } else {
            animFrame = null;
            htmlEl.style.scrollBehavior = prevBehavior;
            history.pushState(null, "", href);
          }
        }

        animFrame = requestAnimationFrame(step);
      }, 30);
    }

    // capture: true intercepta o evento ANTES de qualquer outro handler (incluindo do <details>)
    document.addEventListener("click", handleClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleClick, { capture: true });
      if (animFrame !== null) cancelAnimationFrame(animFrame);
      htmlEl.style.scrollBehavior = "";
    };
  }, []);

  return null;
}
