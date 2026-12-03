"use client";

import { useEffect, useRef } from "react";

type Props = {
  /** Magnitudo batas (NELM). 8 = langit sempurna, 4 = kota. */
  limitingMag: number;
  /** Pendaran cahaya buatan 0–1. */
  glow?: number;
  /** Kekuatan Bima Sakti 0–1. */
  milkyWay?: number;
  /** Arah sumber skyglow (derajat, 0 = atas). Jika kosong, pendaran merata di cakrawala bawah. */
  count?: number;
  seed?: number;
  className?: string;
  /** Latar transparan agar bisa ditumpuk di atas gradien. */
  transparent?: boolean;
  twinkle?: boolean;
  /** Bentuk lingkaran (kubah langit) alih-alih persegi. */
  dome?: boolean;
};

type Star = { x: number; y: number; m: number; t: number; hue: number };

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const M_MAX = 8;

export function StarField({
  limitingMag,
  glow = 0,
  milkyWay = 0,
  count = 2600,
  seed = 7,
  className,
  transparent = true,
  twinkle = true,
  dome = false,
}: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const target = useRef({ limitingMag, glow, milkyWay });
  const current = useRef({ limitingMag, glow, milkyWay });
  const kick = useRef<() => void>(() => {});

  target.current = { limitingMag, glow, milkyWay };

  useEffect(() => {
    kick.current();
  }, [limitingMag, glow, milkyWay]);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rand = rng(seed);
    const stars: Star[] = [];
    // Bintang latar: distribusi magnitudo ~ 3× per magnitudo.
    for (let i = 0; i < count; i++) {
      const u = Math.max(1e-6, rand());
      stars.push({
        x: rand(),
        y: rand(),
        m: M_MAX + Math.log(u) / Math.log(3),
        t: rand() * Math.PI * 2,
        hue: rand(),
      });
    }
    // Bintang padat di pita Bima Sakti.
    const band: Star[] = [];
    for (let i = 0; i < count * 0.9; i++) {
      const along = rand();
      const g = (rand() + rand() + rand() - 1.5) * 0.11;
      const x = along;
      const y = 0.95 - along * 0.9 + g;
      const u = Math.max(1e-6, rand());
      band.push({ x, y, m: M_MAX + Math.log(u) / Math.log(2.6), t: rand() * 6.28, hue: rand() });
    }

    let w = 0;
    let h = 0;
    let dpr = 1;
    let mwLayer: HTMLCanvasElement | null = null;

    const buildMilkyWay = () => {
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(w * dpr * 0.5));
      c.height = Math.max(1, Math.round(h * dpr * 0.5));
      const g = c.getContext("2d")!;
      g.scale(dpr * 0.5, dpr * 0.5);
      const r2 = rng(seed + 99);
      for (let i = 0; i < 70; i++) {
        const along = r2();
        const x = along * w;
        const y = (0.95 - along * 0.9 + (r2() - 0.5) * 0.12) * h;
        const rad = (0.08 + r2() * 0.16) * Math.max(w, h);
        const grd = g.createRadialGradient(x, y, 0, x, y, rad);
        const warm = r2() > 0.6;
        grd.addColorStop(0, warm ? "rgba(236,214,190,0.07)" : "rgba(196,220,232,0.065)");
        grd.addColorStop(1, "rgba(0,0,0,0)");
        g.fillStyle = grd;
        g.beginPath();
        g.arc(x, y, rad, 0, Math.PI * 2);
        g.fill();
      }
      // Lajur debu gelap.
      g.globalCompositeOperation = "destination-out";
      for (let i = 0; i < 26; i++) {
        const along = 0.15 + r2() * 0.7;
        const x = along * w;
        const y = (0.95 - along * 0.9 + (r2() - 0.5) * 0.03) * h;
        const rad = (0.02 + r2() * 0.05) * Math.max(w, h);
        const grd = g.createRadialGradient(x, y, 0, x, y, rad);
        grd.addColorStop(0, "rgba(0,0,0,0.5)");
        grd.addColorStop(1, "rgba(0,0,0,0)");
        g.fillStyle = grd;
        g.beginPath();
        g.arc(x, y, rad, 0, Math.PI * 2);
        g.fill();
      }
      mwLayer = c;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildMilkyWay();
      draw(performance.now());
    };

    const drawStar = (s: Star, L: number, contrast: number, time: number) => {
      const head = L - s.m;
      if (head <= 0) return;
      let a = Math.min(1, head / 1.4) * contrast;
      if (twinkle && !reduce && s.m < 3.2) a *= 0.82 + 0.18 * Math.sin(time * 0.0016 + s.t);
      const r = 0.45 + Math.max(0, 5.2 - s.m) * 0.32;
      const x = s.x * w;
      const y = s.y * h;
      const tint = s.hue > 0.82 ? "255,226,196" : s.hue < 0.18 ? "200,224,255" : "236,242,240";
      ctx.fillStyle = `rgba(${tint},${a.toFixed(3)})`;
      if (r < 0.9) {
        ctx.fillRect(x, y, r * 1.6, r * 1.6);
      } else {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        if (s.m < 1.8) {
          const halo = ctx.createRadialGradient(x, y, 0, x, y, r * 5);
          halo.addColorStop(0, `rgba(${tint},${(a * 0.25).toFixed(3)})`);
          halo.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(x, y, r * 5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const draw = (time: number) => {
      const { limitingMag: L, glow: G, milkyWay: MW } = current.current;
      ctx.clearRect(0, 0, w, h);
      ctx.save();
      if (dome) {
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, Math.min(w, h) / 2, 0, Math.PI * 2);
        ctx.clip();
      }
      if (!transparent) {
        ctx.fillStyle = "#0a1a22";
        ctx.fillRect(0, 0, w, h);
      }
      // Pengangkatan latar langit oleh skyglow.
      if (G > 0) {
        ctx.fillStyle = `rgba(70,86,92,${(G * 0.32).toFixed(3)})`;
        ctx.fillRect(0, 0, w, h);
      }
      const mwVis = MW * Math.max(0, Math.min(1, (L - 5.4) / 1.6)) * (1 - G * 0.8);
      if (mwLayer && mwVis > 0.01) {
        ctx.globalAlpha = mwVis;
        ctx.drawImage(mwLayer, 0, 0, w, h);
        ctx.globalAlpha = 1;
      }
      const contrast = 1 - G * 0.45;
      for (const s of stars) drawStar(s, L, contrast, time);
      if (mwVis > 0.01) {
        for (const s of band) drawStar(s, L - (1 - mwVis) * 2.5, contrast * 0.8, time);
      }
      // Pendaran cakrawala.
      if (G > 0) {
        if (dome) {
          const r = Math.min(w, h) / 2;
          const grd = ctx.createRadialGradient(w / 2, h / 2, r * 0.35, w / 2, h / 2, r);
          grd.addColorStop(0, "rgba(240,164,86,0)");
          grd.addColorStop(1, `rgba(240,150,80,${(G * 0.75).toFixed(3)})`);
          ctx.fillStyle = grd;
          ctx.fillRect(0, 0, w, h);
        } else {
          const grd = ctx.createLinearGradient(0, h, 0, h * 0.35);
          grd.addColorStop(0, `rgba(240,150,80,${(G * 0.6).toFixed(3)})`);
          grd.addColorStop(0.45, `rgba(200,130,90,${(G * 0.18).toFixed(3)})`);
          grd.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = grd;
          ctx.fillRect(0, 0, w, h);
        }
      }
      ctx.restore();
    };

    let raf = 0;
    let visible = false;
    let last = 0;
    const loop = (time: number) => {
      raf = 0;
      const c = current.current;
      const t = target.current;
      const k = reduce ? 1 : 0.14;
      c.limitingMag += (t.limitingMag - c.limitingMag) * k;
      c.glow += (t.glow - c.glow) * k;
      c.milkyWay += (t.milkyWay - c.milkyWay) * k;
      const settling =
        Math.abs(t.limitingMag - c.limitingMag) > 0.002 ||
        Math.abs(t.glow - c.glow) > 0.001 ||
        Math.abs(t.milkyWay - c.milkyWay) > 0.001;
      if (settling || time - last > 33) {
        draw(time);
        last = time;
      }
      if (visible && (settling || (twinkle && !reduce))) raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };
    kick.current = start;

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [count, seed, transparent, twinkle, dome]);

  return <canvas ref={ref} aria-hidden className={className} style={{ width: "100%", height: "100%", display: "block" }} />;
}
