/** Aset gambar hasil imagen di /public/images/gen. */

/** Satu frame per tahun, 2012–2045 (34 gambar). proyeksiSrc() menjepret ke tahun terdekat yang ada. */
export const proyeksiYears: number[] = Array.from({ length: 34 }, (_, i) => 2012 + i);

export function proyeksiSrc(year: number) {
  const y = proyeksiYears.reduce((best, v) => (Math.abs(v - year) < Math.abs(best - year) ? v : best), proyeksiYears[0]);
  return `/images/gen/proyeksi/${y}.webp`;
}

export const bortleSrc = (cls: number) => `/images/gen/bortle/bortle-${cls}.webp`;
export const allskySrc = (site: "rk" | "ruteng") => `/images/gen/peta/allsky-${site}.webp`;
export const satwaSrc = (state: "regional" | "lokal") => `/images/gen/satwa/satwa-${state}.webp`;
export const zonasiSrc = (zone: string) => `/images/gen/zonasi/zonasi-${zone}.webp`;
export function lampSrc({ shield, warm, dim, timer }: { shield: boolean; warm: boolean; dim: boolean; timer: boolean }) {
  const s = shield ? 1 : 0;
  if (timer) return `/images/gen/lampu/lamp-off-s${s}.webp`;
  return `/images/gen/lampu/lamp-s${s}-w${warm ? 1 : 0}-d${dim ? 1 : 0}.webp`;
}
