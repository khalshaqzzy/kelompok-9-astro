"use client";

import clsx from "clsx";
import { useEffect, useRef, useState } from "react";

/** Gambar dengan fade-in saat termuat. Jika file belum ada, elemen disembunyikan dan latar di belakangnya tetap tampil. */
export function Img({
  src,
  alt,
  className,
  sizes,
  priority,
  srcMobile,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  srcMobile?: string;
}) {
  const [state, setState] = useState<"loading" | "ok" | "error">("loading");
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = ref.current;
    if (img?.complete) setState(img.naturalWidth > 0 ? "ok" : "error");
  }, []);

  if (state === "error") return null;

  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={src}
      alt={alt}
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : undefined}
      onLoad={() => setState("ok")}
      onError={() => setState("error")}
      className={clsx(
        "transition-[opacity,filter] duration-1000 ease-out",
        state === "ok" ? "opacity-100 blur-0" : "opacity-0 blur-md",
        className,
      )}
    />
  );

  if (!srcMobile) return img;
  return (
    <picture className="contents">
      <source media="(max-width: 767px)" srcSet={srcMobile} />
      {img}
    </picture>
  );
}
