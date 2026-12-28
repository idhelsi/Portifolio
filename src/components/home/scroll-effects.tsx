"use client";

import { useEffect } from "react";

/* Melhoria progressiva apenas (mesma mecânica da prévia aprovada):
   1) reveal UMA VEZ só: IntersectionObserver revela e desobserva —
      rolar de volta nunca apaga de novo. Sem JS, o conteúdo nasce
      visível (nada é escondido no CSS).
   2) realça o fixado em leitura e, sem suporte a scroll-driven CSS,
      troca imagem/legenda do painel. Com scroll-driven, imagem e
      legenda trocam por CSS puro, na mesma timeline, sem JS. */
export const ScrollEffects = () => {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const timers: number[] = [];
    const observers: IntersectionObserver[] = [];

    /* ---- Reveal travado: uma vez, sem repetir ao rolar de volta ---- */
    const revealEls = Array.from(document.querySelectorAll(".dh-reveal"));
    if (revealEls.length && !reduced) {
      document.documentElement.classList.add("dh-reveal-js");
      const revealObserver = new IntersectionObserver(
        (entries) => {
          /* cascata curta entre os que entram juntos: o olho percebe
             a sequência mesmo rolando rápido no mobile */
          const entering = entries
            .filter((entry) => entry.isIntersecting)
            .sort(
              (a, b) =>
                a.boundingClientRect.top - b.boundingClientRect.top,
            );
          entering.forEach((entry, index) => {
            const el = entry.target as HTMLElement;
            const delay = Math.min(index * 90, 270);
            revealObserver.unobserve(el);
            el.style.setProperty("--dh-reveal-delay", `${delay}ms`);
            el.classList.add("is-revealed");
            /* depois da transição, devolve o elemento ao estado natural
               (hover/escalonamento intactos, opacidade final 1) */
            timers.push(
              window.setTimeout(() => {
                el.classList.remove("dh-reveal", "is-revealed");
                el.style.removeProperty("--dh-reveal-delay");
              }, 800 + delay),
            );
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0 },
      );
      revealEls.forEach((el) => revealObserver.observe(el));
      observers.push(revealObserver);
    }

    /* ---- Painel dos fixados ---- */
    const items = Array.from(document.querySelectorAll(".dh-fix-item"));
    const shots = Array.from(
      document.querySelectorAll(".dh-panel-shot img"),
    );
    const captions = Array.from(
      document.querySelectorAll(".dh-panel-caption span"),
    );
    if (items.length) {
      const cssPanel =
        window.CSS &&
        CSS.supports &&
        CSS.supports("animation-timeline: view()");
      if (!cssPanel) document.documentElement.classList.add("dh-panel-js");

      const activate = (index: number) => {
        items.forEach((el, i) =>
          el.classList.toggle("is-active", i === index),
        );
        shots.forEach((el, i) =>
          el.classList.toggle("is-active", i === index),
        );
        captions.forEach((el, i) =>
          el.classList.toggle("is-active", i === index),
        );
      };
      activate(0);

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting)
              activate(items.indexOf(entry.target));
          });
        },
        { rootMargin: "-42% 0px -42% 0px", threshold: 0 },
      );
      items.forEach((el) => observer.observe(el));
      observers.push(observer);
    }

    return () => {
      observers.forEach((observer) => observer.disconnect());
      timers.forEach((timer) => window.clearTimeout(timer));
      document.documentElement.classList.remove(
        "dh-reveal-js",
        "dh-panel-js",
      );
    };
  }, []);

  return null;
};
