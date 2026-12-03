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

/** Dekorasi hasil imagen untuk bagian malam (cat air di atas gelap + ukiran atlas bintang). */
const d = (name: string) => `/images/gen/deco/${name}.webp`;
export const deco = {
  band: d("wash-night-band"),
  warm: d("wash-night-warm"),
  blot: d("wash-night-blot"),
  fernL: d("fern-night-left"),
  fernR: d("fern-night-right"),
  flower: d("flower-night"),
  crux: d("atlas-crux"),
  scorpius: d("atlas-scorpius"),
  ring: d("atlas-ring"),
  grid: d("atlas-grid"),
  compass: d("atlas-compass"),
  /** Plat atlas Ranu Kumbolo (dekoratif) untuk pembuka Kawasan: desktop 2800×1200, ponsel 1200×1200. */
  plate: d("ranu-kumbolo-plate"),
  plateM: d("ranu-kumbolo-plate-m"),
};
