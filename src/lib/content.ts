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
