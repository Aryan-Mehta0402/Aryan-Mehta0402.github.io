# CLAUDE.md

Aryan Mehta's personal site. Its main readers are recruiters for quant research and ML roles; it also holds puzzles, bridge hands, game results and posts.
Astro 7 static site, published to GitHub Pages by `.github/workflows/deploy.yml` on push to `main`.

## Commands

- `npm run dev`: local server with drafts, samples and TODO notes visible.
- `npm run build`: must pass before any commit. Content schema errors (`src/content.config.ts`) and bad bridge deals stop the build with a message.
- Design review: `npm run build`, then `node .claude/skills/design-taste-frontend/scripts/look.mjs dist/index.html --root dist --kind site` (add `--quick` for other pages). Fix every finding it reports.

## Layout

- `src/site.config.ts`: name, links, email, menu, "Right now", game definitions.
- `src/content/{projects,posts,puzzles,bridge}/*.md` and `src/data/{games,updates}.yaml`: all content. The content skills in `.claude/skills/` describe each format.
- `src/lib/`: `bridge.ts` (PBN parsing, auction layout), `games.ts` (share-text parsing), `vix.ts` (chart data), `content.ts` (draft filter, dates), `rehype-reveal.mjs` (Hint/Solution/Answer headings become `<details class="reveal">` in puzzles and bridge; `!S !H !D !C` become suit symbols).
- `src/components/`: `Header` (menu; folds behind a button under 760px), `Footer`, `VixChart` and `VariantPlot` (volatility charts, currently unused), `Puzzle` (answer check, solved state in localStorage), `BridgeDeal`, `Updates`, `DevNote` (dev-only TODO box).
- `src/styles/global.css`: colour tokens, the outlined `.block` shape, `.btn` (with `.sun`, `.pink`, `.sky`), prose and list styles.
- `src/data/vix-replica.csv`: exported from the private NIFTY volatility engine repo (`reports/surface/vix_replica_variants.csv`, column `all_traded_roll2`). Never edit by hand.

## Rules

- **Never invent facts about Aryan**: roles, teammates, results, employers, awards, dates. Use only what is in the repos or what Aryan says; leave a `todo:` item or a `DevNote` for anything missing.
- Keep Aryan's email out of the code unless Aryan adds it to `site.config.ts`.
- `draft: true` / `sample: true` hide content from the live build (`src/lib/content.ts`). New posts start as drafts.
- Design (chosen by Aryan: "bold and playful", palette "card table"): pale felt-green squared paper (`--paper`), black 3px outlines with offset block shadows, three bright inks (`--mustard`, `--coral`, `--cobalt`), Archivo throughout (expanded width for headings). Not the cream/yellow/pink/cyan of the site that inspired it. The home page is an intro plus announcements only; projects, courses, blog and the fun pages each live on their own page. Keep it neat: sentence case, no eyebrow labels, uppercase mono tags, card trios, glows or numbered markers. Aryan is redesigning step by step: show screenshots and wait for feedback before moving to the next page.
- Headings: two lines at most at 320px. Copy: plain, specific, no slogans (see `.claude/skills/taste-copywriting`).
- Don't modify the upstream skills in `.claude/skills/` (Taste Skill, Anthropic's `frontend-design` and `theme-factory`, and Meng To's skills); they are copied unchanged from their repos.
- Commit messages: short and plain, e.g. `Add puzzle: Two heads in a row`.
