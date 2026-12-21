# aryan-mehta0402.github.io

My personal site: projects, a CV, writing, a puzzle collection, a bridge diary and a log of daily games.
Built with [Astro](https://astro.build) and published to GitHub Pages on every push to `main`.

## Run it locally

Needs Node 22 or newer.

```bash
npm install
npm run dev        # http://localhost:4321, shows drafts, samples and TODO notes
npm run build      # the live site, into dist/
npm run preview    # serve dist/ to check the build
```

## Publishing

`.github/workflows/deploy.yml` builds and deploys on every push to `main`.
One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
The site is then at https://aryan-mehta0402.github.io.

## Where things live

| What | File | Address |
| --- | --- | --- |
| Name, links, email, "Right now", menu | `src/site.config.ts` | everywhere |
| CV | `public/cv.pdf` | `/cv/` |
| Projects | `src/content/projects/*.md` | `/projects/<file name>/` |
| Posts | `src/content/posts/*.md` | `/writing/<file name>/`, `/rss.xml` |
| Puzzles | `src/content/puzzles/*.md` | `/puzzles/<file name>/` |
| Bridge hands | `src/content/bridge/*.md` | `/bridge/<file name>/` |
| Daily game results | `src/data/games.yaml` | `/games/` |
| Dated updates and achievements | `src/data/updates.yaml` | home page, `/about/` |
| Home page | `src/pages/index.astro` | `/` |
| Colours and type | `src/styles/global.css` | |

Field names for every content type are in `src/content.config.ts`; the build fails with a clear message if one is wrong.

**Drafts and samples.** Anything with `draft: true` or `sample: true` shows in `npm run dev` but not on the live site.
The sample post, bridge hand and game results are there to show the format: delete them once you add real ones.
To preview the live site with drafts included: `SHOW_DRAFTS=1 npm run build`.

**TODO notes.** Pages show yellow notes in `npm run dev` for things only I can fill in (roles, teammates, results).
They never appear on the live site. Project notes are the `todo:` list in each project file.

### Adding content by hand

- **Puzzle:** copy a file in `src/content/puzzles/`. `## Hint` and `## Solution` sections become click-to-reveal blocks.
  `answer: 1/4` turns on the answer box (numbers within 0.1% count as right; for text, list alternatives with `|`).
- **Bridge hand:** the deal is one PBN string, `"N:AKQ.xxx... ..."` (four hands clockwise from the named seat, suits in the order ♠.♥.♦.♣).
  The build checks every hand has 13 cards. Write suits in text as `!S !H !D !C`. `hide: [N, E, S]` makes it a lead problem.
- **Game result:** paste the share text into `src/data/games.yaml` under `result: |`.
- **Post:** new file in `src/content/posts/` with `title`, `date`, `summary`, and `draft: true` until it's ready.

Maths works everywhere with `$...$` and `$$...$$` (KaTeX).

## Using Claude Code with this repo

`.claude/skills/` holds skills that load automatically when Claude Code runs in this folder:

| Skill | Use it for |
| --- | --- |
| `design-taste-frontend`, `taste-copywriting` | [Taste Skill](https://github.com/Leonxlnx/taste-skill) v2.6.0 (MIT), unmodified. Design direction, layout and copy review. Run its checker with `node .claude/skills/design-taste-frontend/scripts/look.mjs dist/index.html --root dist --kind site` after `npm run build`. |
| `add-puzzle` | "Add this puzzle: ..." |
| `log-bridge-hand` | "Log this hand: ..." (a description, PBN or BBO record) |
| `log-game` | Paste a Connections or Wordle share result |
| `new-post` | Start or edit a post |
| `add-update` | News, achievements, or a new "Right now" line |

To update the Taste Skill, replace both folders with the new release from its GitHub releases page; don't edit them in place.

## Credits

Instrument Sans by the Instrument Sans Project Authors, SIL Open Font License (`public/fonts/OFL.txt`).
The home-page chart is India VIX rebuilt from NIFTY option closes by my volatility engine, plotted against the official index.
