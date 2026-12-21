// Two small rehype plugins for Markdown content.
//
// rehypeReveal: in puzzles and bridge entries, a level-2 heading that starts with
// "Hint", "Solution" or "Answer" turns itself and everything up to the next level-2
// heading into a closed <details> block, so readers choose when to look.
//
// rehypeSuits: in bridge entries, !S !H !D !C become ♠ ♥ ♦ ♣ (hearts and diamonds in red).
// Write "!S" followed by a rank or a space, e.g. "led the !SK" or "a !H void".

const REVEAL = /^(hint|solution|answer)\b/i;

function textOf(node) {
  if (node.type === 'text') return node.value;
  return (node.children || []).map(textOf).join('');
}

function inCollection(file, names) {
  const path = (file && (file.path || (file.history && file.history[0]))) || '';
  return names.some((name) => path.includes(`/content/${name}/`));
}

export function rehypeReveal() {
  return (tree, file) => {
    if (!inCollection(file, ['puzzles', 'bridge'])) return;
    const out = [];
    let group = null;
    for (const node of tree.children) {
      const isH2 = node.type === 'element' && node.tagName === 'h2';
      if (isH2) {
        const label = textOf(node).trim();
        const match = label.match(REVEAL);
        if (match) {
          const kind = match[1].toLowerCase();
          group = {
            type: 'element',
            tagName: 'details',
            properties: { className: ['reveal', `reveal-${kind}`] },
            children: [{ type: 'element', tagName: 'summary', properties: {}, children: [{ type: 'text', value: label }] }],
          };
          out.push(group);
          continue;
        }
        group = null;
      }
      if (group) group.children.push(node);
      else out.push(node);
    }
    tree.children = out;
  };
}

// U+FE0E asks for the text glyph, so phones don't swap in a red-heart emoji.
const SUITS = { S: ['♠\uFE0E', 'black'], H: ['♥\uFE0E', 'red'], D: ['♦\uFE0E', 'red'], C: ['♣\uFE0E', 'black'] };

function splitSuits(value) {
  const parts = [];
  let last = 0;
  const re = /!([SHDC])/g;
  let m;
  while ((m = re.exec(value))) {
    if (m.index > last) parts.push({ type: 'text', value: value.slice(last, m.index) });
    const [symbol, colour] = SUITS[m[1]];
    parts.push({
      type: 'element',
      tagName: 'span',
      properties: { className: ['suit', `suit-${colour}`], 'aria-label': { S: 'spades', H: 'hearts', D: 'diamonds', C: 'clubs' }[m[1]] },
      children: [{ type: 'text', value: symbol }],
    });
    last = re.lastIndex;
  }
  if (!parts.length) return null;
  if (last < value.length) parts.push({ type: 'text', value: value.slice(last) });
  return parts;
}

export function rehypeSuits() {
  return (tree, file) => {
    if (!inCollection(file, ['bridge', 'posts'])) return;
    const walk = (node) => {
      if (!node.children) return;
      if (node.type === 'element' && (node.tagName === 'code' || node.tagName === 'pre')) return;
      const next = [];
      for (const child of node.children) {
        if (child.type === 'text') {
          const parts = splitSuits(child.value);
          if (parts) next.push(...parts);
          else next.push(child);
        } else {
          walk(child);
          next.push(child);
        }
      }
      node.children = next;
    };
    walk(tree);
  };
}
