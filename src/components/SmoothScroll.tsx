"use client";

import Lenis from "lenis";
import { useEffect } from "react";

/** Judul, kicker, dan lead tiap bagian muncul lembut saat masuk layar. Hanya ditambahkan lewat JS, jadi tanpa JS konten tetap tampil. */
function useReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const scope = "[data-section]:not(#awal):not(#senja)";
    const els = Array.from(
      document.querySelectorAll<HTMLElement>(`${scope} h2.t-h2, ${scope} .t-lead, ${scope} [data-reveal]`),
    ).filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.9);
    const groups = new Map<Element, number>();
    els.forEach((el) => {
      const sec = el.closest("[data-section]")!;
      const i = groups.get(sec) ?? 0;
      groups.set(sec, i + 1);
      el.style.setProperty("--reveal-delay", `${Math.min(i, 3) * 70}ms`);
      el.classList.add("reveal");
    });
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export function SmoothScroll() {
  useReveal();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true, anchors: { offset: -16 } });
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);
  return null;
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
  if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.8 });
  else el.scrollIntoView({ behavior: "smooth" });
}
