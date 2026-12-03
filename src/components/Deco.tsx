import clsx from "clsx";
import type { CSSProperties } from "react";
import { Img } from "@/components/Img";
import { sm } from "@/components/Crossfade";

/**
 * Lapisan dekoratif (cat air / ukiran atlas). Tidak bisa diklik, tersembunyi dari pembaca layar,
 * dan hilang dengan sendirinya bila filenya belum ada.
 */
export function Deco({
  src,
  className,
  imgClassName,
  opacity = 1,
  blend = "normal",
  style,
}: {
  src: string;
  className?: string;
  imgClassName?: string;
  opacity?: number;
  blend?: CSSProperties["mixBlendMode"];
  style?: CSSProperties;
}) {
  return (
    <div
      aria-hidden
      className={clsx("pointer-events-none absolute select-none", className)}
      style={{ opacity, mixBlendMode: blend, ...style }}
    >
      <Img src={src} srcMobile={sm(src)} alt="" className={clsx("size-full object-contain", imgClassName)} />
    </div>
  );
}
