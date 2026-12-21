// India VIX replica vs the official index, read from src/data/vix-replica.csv.
// The CSV comes from the volatility engine's M3 report (variant all_traded/roll2).
// Any figure the site prints about the replica is computed here, from that file.
import raw from '../data/vix-replica.csv?raw';

export type VixRow = { d: string; r: number; v: number };

export const vixRows: VixRow[] = raw
  .trim()
  .split('\n')
  .slice(1)
  .map((line) => {
    const [d, r, v] = line.split(',');
    return { d, r: Number(r), v: Number(v) };
  })
  .filter((x) => Number.isFinite(x.r) && Number.isFinite(x.v));

const mean = (a: number[]) => a.reduce((s, x) => s + x, 0) / a.length;
const sd = (a: number[], m: number) => Math.sqrt(mean(a.map((x) => (x - m) ** 2)));

const R = vixRows.map((x) => x.r);
const V = vixRows.map((x) => x.v);
const G = vixRows.map((x) => x.r - x.v);
const mr = mean(R), mv = mean(V), mg = mean(G);

export const vixStats = {
  days: vixRows.length,
  corr: mean(vixRows.map((x) => (x.r - mr) * (x.v - mv))) / (sd(R, mr) * sd(V, mv)),
  trackingError: sd(G, mg),
  maxGap: Math.max(...G.map(Math.abs)),
  firstYear: vixRows[0].d.slice(0, 4),
  lastYear: vixRows[vixRows.length - 1].d.slice(0, 4),
};
