// Reads PBN-style deals and auctions for the bridge diary. Errors stop the build
// with a message that names the problem, so a mistyped hand never goes live.

export type Seat = 'N' | 'E' | 'S' | 'W';
export type SuitKey = 'S' | 'H' | 'D' | 'C';
export type Hand = Record<SuitKey, string[]> | null; // null = not given

export const SEATS: Seat[] = ['N', 'E', 'S', 'W'];
export const SUIT_KEYS: SuitKey[] = ['S', 'H', 'D', 'C'];
export const SEAT_NAMES: Record<Seat, string> = { N: 'North', E: 'East', S: 'South', W: 'West' };
// U+FE0E asks for the text glyph, so phones don't swap in a red-heart emoji.
export const SUIT_SYMBOLS: Record<SuitKey, string> = { S: '♠\uFE0E', H: '♥\uFE0E', D: '♦\uFE0E', C: '♣\uFE0E' };
export const SUIT_NAMES: Record<SuitKey, string> = { S: 'spades', H: 'hearts', D: 'diamonds', C: 'clubs' };
const RANKS = 'AKQJT98765432';

export function rankLabel(r: string) {
  return r === 'T' ? '10' : r;
}

export function parseDeal(pbn: string, where = 'deal'): Record<Seat, Hand> {
  const trimmed = pbn.trim();
  const m = trimmed.match(/^([NESW])\s*:\s*(.+)$/i);
  if (!m) throw new Error(`${where}: start with a seat and a colon, e.g. "N:AK4.K32.QJ5.A874 ..."`);
  const first = m[1].toUpperCase() as Seat;
  const hands = m[2].trim().split(/\s+/);
  if (hands.length !== 4) throw new Error(`${where}: expected 4 hands separated by spaces, found ${hands.length}`);

  const start = SEATS.indexOf(first);
  const result = {} as Record<Seat, Hand>;
  const seen = new Map<string, Seat>();

  hands.forEach((text, i) => {
    const seat = SEATS[(start + i) % 4];
    if (text === '-') {
      result[seat] = null;
      return;
    }
    const suits = text.replace(/10/g, 'T').toUpperCase().split('.');
    if (suits.length !== 4) throw new Error(`${where}: ${SEAT_NAMES[seat]}'s hand "${text}" needs four suits separated by dots`);
    const hand = {} as Record<SuitKey, string[]>;
    let count = 0;
    suits.forEach((cards, s) => {
      const key = SUIT_KEYS[s];
      const ranks = cards.split('').filter((c) => c !== '-');
      for (const r of ranks) {
        if (!RANKS.includes(r)) throw new Error(`${where}: "${r}" in ${SEAT_NAMES[seat]}'s ${SUIT_NAMES[key]} is not a card`);
        const card = key + r;
        if (seen.has(card)) throw new Error(`${where}: ${SUIT_SYMBOLS[key]}${rankLabel(r)} is in both ${SEAT_NAMES[seen.get(card)!]} and ${SEAT_NAMES[seat]}`);
        seen.set(card, seat);
      }
      hand[key] = ranks.sort((a, b) => RANKS.indexOf(a) - RANKS.indexOf(b));
      count += ranks.length;
    });
    if (count !== 13) throw new Error(`${where}: ${SEAT_NAMES[seat]} has ${count} cards, not 13`);
    result[seat] = hand;
  });
  return result;
}

export function hcp(hand: Hand) {
  if (!hand) return null;
  const points: Record<string, number> = { A: 4, K: 3, Q: 2, J: 1 };
  return SUIT_KEYS.reduce((sum, s) => sum + hand[s].reduce((t, r) => t + (points[r] ?? 0), 0), 0);
}

export type Call = { text: string; suit?: SuitKey; red?: boolean; kind: 'bid' | 'pass' | 'double' | 'redouble' | 'allpass' | 'unknown' };

export function parseCall(token: string): Call {
  const t = token.trim().toUpperCase();
  if (t === 'P' || t === 'PASS') return { text: 'Pass', kind: 'pass' };
  if (t === 'X' || t === 'DBL') return { text: 'Dbl', kind: 'double' };
  if (t === 'XX' || t === 'RDBL') return { text: 'Rdbl', kind: 'redouble' };
  if (t === 'AP') return { text: 'All pass', kind: 'allpass' };
  if (t === '?') return { text: '?', kind: 'unknown' };
  const m = t.match(/^([1-7])(C|D|H|S|NT|N)$/);
  if (!m) return { text: token, kind: 'unknown' };
  if (m[2] === 'NT' || m[2] === 'N') return { text: `${m[1]}NT`, kind: 'bid' };
  const suit = m[2] as SuitKey;
  return { text: m[1], suit, red: suit === 'H' || suit === 'D', kind: 'bid' };
}

// Auction table rows in W N E S column order, with blanks before the dealer.
export function auctionRows(auction: string, dealer: Seat): (Call | null)[][] {
  const order: Seat[] = ['W', 'N', 'E', 'S'];
  const cells: (Call | null)[] = Array(order.indexOf(dealer)).fill(null);
  for (const token of auction.trim().split(/\s+/).filter(Boolean)) cells.push(parseCall(token));
  const rows: (Call | null)[][] = [];
  for (let i = 0; i < cells.length; i += 4) rows.push(cells.slice(i, i + 4));
  return rows;
}

// "SJ", "!SJ", "♠J" or "S10" -> { suit, rank }
export function parseCard(text: string): { suit: SuitKey; rank: string } | null {
  const t = text.replace(/^!/, '').replace('♠', 'S').replace('♥', 'H').replace('♦', 'D').replace('♣', 'C').toUpperCase().replace('10', 'T');
  const m = t.match(/^([SHDC])([AKQJT2-9])$/);
  return m ? { suit: m[1] as SuitKey, rank: m[2] } : null;
}
