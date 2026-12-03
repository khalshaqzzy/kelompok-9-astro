import { categories, criteria, projection, timeline, type CriterionKey, type SiteId } from "@/data/study";

/** Format angka gaya Indonesia: koma desimal, titik ribuan. */
export function fmt(n: number, digits = 2) {
  return n.toLocaleString("id-ID", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

export function clamp(n: number, a = 0, b = 1) {
  return Math.min(b, Math.max(a, n));
}

export function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

/** m = −2,5 log10(B_total / 108.000 cd/m²), B dalam µcd/m². */
export function sqmFromTotal(bTotalMicro: number) {
  return -2.5 * Math.log10((bTotalMicro * 1e-6) / 108000);
}

export function totalFromSqm(sqm: number) {
  return 108000 * Math.pow(10, -0.4 * sqm) * 1e6; // µcd/m²
}

/** Keadaan langit Ranu Kumbolo pada tahun tertentu. ≤2025 dari timeline, >2025 dari laju konstan. */
export function skyAt(year: number) {
  const { baseYear, bArtif2025, bNatural, growth } = projection;
  if (year <= baseYear) {
    const row = timeline.rk.find((r) => r.year === Math.round(year)) ?? timeline.rk[0];
    const total = totalFromSqm(row.sqm);
    const artif = Math.max(0, total - bNatural);
    return { year, sqm: row.sqm, artif, ratio: artif / bNatural, measured: true };
  }
  const artif = bArtif2025 * Math.pow(1 + growth, year - baseYear);
  const sqm = sqmFromTotal(bNatural + artif);
  return { year, sqm, artif, ratio: artif / bNatural, measured: false };
}

/** Tahun ketika cahaya buatan menyamai langit alami (R = 1). */
export function crossoverYear() {
  const { baseYear, bArtif2025, bNatural, growth } = projection;
  return baseYear + Math.log(bNatural / bArtif2025) / Math.log(1 + growth);
}

/** Kelas Bortle menurut ambang Light Pollution Map. */
export function bortleFromSqm(sqm: number) {
  const t = [21.99, 21.89, 21.69, 20.49, 19.5, 18.94, 18.38, 17.8];
  const i = t.findIndex((v) => sqm >= v);
  return i === -1 ? 9 : i + 1;
}

/** Perkiraan NELM dari SQM (pendekatan Schaefer). */
export function nelmFromSqm(sqm: number) {
  return 7.93 - 5 * Math.log10(Math.pow(10, 4.316 - sqm / 5) + 1);
}

export type Scores = Record<CriterionKey, number>;

export function baseScores(site: SiteId): Scores {
  return Object.fromEntries(criteria.map((c) => [c.key, c[site]])) as Scores;
}

export function weightedScore(scores: Scores) {
  return criteria.reduce((sum, c) => sum + (c.weight / 100) * scores[c.key], 0);
}

export function category(score: number) {
  return categories.find((c) => score >= c.min - 1e-9)!.label;
}
