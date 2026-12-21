// Everything personal that appears on more than one page lives here.
// Leave a value as '' to hide it everywhere.

export const site = {
  name: 'Aryan Mehta',
  // One line, used in <title>, link previews and the footer.
  description:
    'AI undergraduate at IIT Hyderabad working on volatility research and machine learning. Projects, puzzles, bridge hands and writing.',
  // TODO: add the address you want recruiters to use.
  email: '',
  github: 'https://github.com/Aryan-Mehta0402',
  // TODO: e.g. 'https://www.linkedin.com/in/your-handle'
  linkedin: '',
  // Put your CV at public/cv.pdf. The CV page and the menu link pick it up.
  cvPath: '/cv.pdf',
  // TODO: e.g. 'January 2027'. Shown next to the CV link.
  cvUpdated: '',
};

// One or two sentences on what you're doing right now. Shown on the home page; keep it current.
export const now = {
  updated: 'December 2026',
  text: 'Writing up the volatility engine. Stages 1 to 6 are built and the out-of-sample run is done; the write-up, a tear sheet and a v1.0 release are next.',
};

export const menu = [
  { href: '/projects/', label: 'Work' },
  { href: '/writing/', label: 'Writing' },
  { href: '/puzzles/', label: 'Puzzles' },
  { href: '/bridge/', label: 'Bridge' },
  { href: '/games/', label: 'Games' },
  { href: '/about/', label: 'About' },
  { href: '/cv/', label: 'CV' },
];

// Games shown on /games. `kind` decides how a pasted result is read:
//  connections — the coloured-square grid; counts mistakes
//  wordle      — reads "3/6" or "X/6" from the first line
//  plain       — shows the text as you pasted it
export const games = [
  { id: 'connections', name: 'Connections', url: 'https://www.nytimes.com/games/connections', kind: 'connections' },
  { id: 'wordle', name: 'Wordle', url: 'https://www.nytimes.com/games/wordle', kind: 'wordle' },
] as const;
