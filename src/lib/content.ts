// Drafts and samples show while you work (`npm run dev`) and never on the built site.
// To preview them in a build, run: SHOW_DRAFTS=1 npm run build
export const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === '1';

export function isVisible(entry: { data: { draft?: boolean; sample?: boolean } }) {
  return showDrafts || (!entry.data.draft && !entry.data.sample);
}

export function byDateDesc<T extends { data: { date: Date } }>(a: T, b: T) {
  return b.data.date.getTime() - a.data.date.getTime();
}

const fmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
export function formatDate(d: Date) {
  return fmt.format(d);
}

export function isoDate(d: Date) {
  return d.toISOString().slice(0, 10);
}

// Dates in updates.yaml can be a year, a month or a day.
export type When = { date: Date; precision: 'year' | 'month' | 'day' };
const monthYear = new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
export function formatWhen(w: When) {
  return w.precision === 'year' ? String(w.date.getUTCFullYear()) : monthYear.format(w.date);
}
export function isoWhen(w: When) {
  const iso = isoDate(w.date);
  return w.precision === 'year' ? iso.slice(0, 4) : w.precision === 'month' ? iso.slice(0, 7) : iso;
}
// Newest first; within a year, dated entries come before ones that only give the year.
export function byWhenDesc<T extends { data: { date: When } }>(a: T, b: T) {
  const key = (w: When) => (w.precision === 'year' ? Date.UTC(w.date.getUTCFullYear(), 0, 1) : w.date.getTime());
  return key(b.data.date) - key(a.data.date);
}
