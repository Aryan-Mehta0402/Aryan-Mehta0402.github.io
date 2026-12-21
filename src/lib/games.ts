// Reads pasted share text from daily word games.

const SQUARE = /[\u{1F7E5}-\u{1F7EB}\u2B1B\u2B1C]/u; // coloured squares plus black/white squares

export function gridRows(text: string): string[][] {
  return text
    .split('\n')
    .map((line) => Array.from(line.trim()).filter((ch) => SQUARE.test(ch)))
    .filter((row) => row.length > 0);
}

// Connections: four squares per row; a row of one colour is a found group.
export function readConnections(text: string) {
  const rows = gridRows(text).filter((r) => r.length === 4);
  const found = rows.filter((r) => r.every((c) => c === r[0])).length;
  const mistakes = rows.length - found;
  return { rows, found, mistakes, solved: found === 4 };
}

// Wordle: "Wordle 1,234 3/6" -> 3, "X/6" -> null (missed)
export function readWordle(text: string) {
  const m = text.match(/\b([1-6X])\/6\b/i);
  const rows = gridRows(text);
  if (!m) return { rows, guesses: null as number | null, solved: false };
  const solved = m[1].toUpperCase() !== 'X';
  return { rows, guesses: solved ? Number(m[1]) : null, solved };
}

const DAY = 86_400_000;

// Days in a row ending on the most recent entry.
export function streak(dates: Date[]) {
  const days = [...new Set(dates.map((d) => Math.floor(d.getTime() / DAY)))].sort((a, b) => b - a);
  if (!days.length) return 0;
  let n = 1;
  for (let i = 1; i < days.length && days[i - 1] - days[i] === 1; i++) n++;
  return n;
}
