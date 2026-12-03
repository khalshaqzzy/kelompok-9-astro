"use client";

import clsx from "clsx";
import { useEffect, useRef, useState } from "react";

/** Path versi kecil (-sm) dari aset di /images/gen. */
export function sm(src: string) {
  return src.replace(/\.(webp|jpg|png)$/, "-sm.$1");
}

type Layer = { src: string; id: number; loaded: boolean };

/**
 * Gambar yang berganti dengan crossfade halus. Lapisan baru baru tampil setelah termuat,
 * jadi tidak pernah berkedip kosong. Lapisan lama dibuang setelah transisi selesai.
 */
export function Crossfade({
  src,
  alt,
  className,
  imgClassName,
  duration = 700,
  small = true,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  duration?: number;
  /** Pakai varian -sm di layar ≤ 767px. */
  small?: boolean;
  priority?: boolean;
}) {
  const idRef = useRef(0);
  const [layers, setLayers] = useState<Layer[]>([{ src, id: 0, loaded: false }]);

  useEffect(() => {
    setLayers((ls) => {
      if (ls[ls.length - 1]?.src === src) return ls;
      idRef.current += 1;
      // Lapisan yang belum termuat sudah usang, jadi dibuang. Lapisan termuat tetap tinggal:
      // yang di bawah baru dilepas setelah lapisan di atasnya selesai memudar (lihat onLoad),
      // jadi saat slider diseret cepat dasar yang buram tidak pernah hilang.
      const loaded = ls.filter((l) => l.loaded);
      const keep = loaded.length ? loaded : ls.slice(-1);
      return [...keep, { src, id: idRef.current, loaded: false }];
    });
  }, [src]);

  const seen = useRef(new Set<number>());
  const onLoad = (id: number) => {
    if (seen.current.has(id)) return;
    seen.current.add(id);
    // Gambar dari cache bisa "termuat" sebelum opacity 0 sempat dilukis, sehingga transisi
    // terlewat. Tunggu dua frame agar browser melukis keadaan awal dulu, baru pudarkan masuk.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => setLayers((ls) => ls.map((l) => (l.id === id ? { ...l, loaded: true } : l)))),
    );
    window.setTimeout(() => {
      setLayers((ls) => {
        const idx = ls.findIndex((l) => l.id === id);
        return idx > 0 ? ls.slice(idx) : ls;
      });
    }, duration + 120);
  };

  const top = layers[layers.length - 1];

  return (
    <div className={clsx(!/\b(absolute|fixed)\b/.test(className ?? "") && "relative", "overflow-hidden", className)}>
      {layers.map((l) => {
        // Lapisan baru menumpuk di atas lapisan lama, jadi cukup munculkan saat sudah termuat.
        const visible = l.loaded;
        return (
          <picture key={l.id} className="contents">
            {small && <source media="(max-width: 767px)" srcSet={sm(l.src)} />}
            <img
              src={l.src}
              alt={l.id === top.id ? alt : ""}
              aria-hidden={l.id !== top.id}
              decoding="async"
              loading={priority ? "eager" : "lazy"}
              onLoad={() => onLoad(l.id)}
              onError={() => setLayers((ls) => (ls.length > 1 ? ls.filter((x) => x.id !== l.id) : ls))}
              ref={(el) => {
                if (el?.complete && el.naturalWidth > 0 && !l.loaded) onLoad(l.id);
              }}
              className={clsx("absolute inset-0 size-full object-cover", imgClassName)}
              style={{ opacity: visible ? 1 : 0, transition: `opacity ${duration}ms cubic-bezier(0.22,1,0.36,1)` }}
            />
          </picture>
        );
      })}
    </div>
  );
}

/** Pramuat beberapa gambar (mis. tahun di sekitar posisi slider). */
export function usePreload(srcs: string[], enabled = true) {
  const key = srcs.join("|");
  useEffect(() => {
    if (!enabled) return;
    const small = window.matchMedia("(max-width: 767px)").matches;
    const imgs = srcs.map((s) => {
      const i = new Image();
      i.decoding = "async";
      i.src = small ? sm(s) : s;
      return i;
    });
    return () => {
      imgs.length = 0;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, enabled]);
}
