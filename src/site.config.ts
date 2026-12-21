// Everything personal that appears on more than one page lives here.
// Leave a value as '' to hide it everywhere.

export const site = {
  name: 'Aryan Mehta',
  // One line, used in <title>, link previews and the footer.
  description:
    'Aryan Mehta studies Artificial Intelligence at IIT Hyderabad and works on game theory, multi-agent systems and machine learning. Projects, courses, a blog, and a corner for puzzles, bridge and daily games.',
  email: 'ai23btech11014@iith.ac.in',
  github: 'https://github.com/Aryan-Mehta0402',
  linkedin: 'https://www.linkedin.com/in/aryan-mehta-08651b286/',
  // Put your CV at public/cv.pdf. The CV page and the menu link pick it up.
  cvPath: '/cv.pdf',
  // TODO: e.g. 'January 2027'. Shown next to the CV link.
  cvUpdated: '',
  // Put a square-ish photo at public/images/me.jpg; the home page picks it up.
  photo: '/images/me.jpg',
  // University shown on the Courses page for courses without a `where`.
  university: 'IIT Hyderabad',
  // Show grades on the Courses page (only for courses that list one).
  showGrades: false,
};

// One or two sentences on what you're doing right now. Shown on the home page; keep it current.
export const now = {
  updated: 'December 2026',
  text: 'Writing up the volatility engine. Stages 1 to 6 are built and the out-of-sample run is done; the write-up, a tear sheet and a v1.0 release are next.',
};

export const menu = [
  { href: '/about/', label: 'About' },
  { href: '/projects/', label: 'Projects' },
  { href: '/courses/', label: 'Courses' },
  { href: '/blog/', label: 'Blog' },
  // Puzzles, the bridge diary and the games log live under one menu item.
  { href: '/fun/', label: 'Fun', also: ['/puzzles/', '/bridge/', '/games/'] },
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
