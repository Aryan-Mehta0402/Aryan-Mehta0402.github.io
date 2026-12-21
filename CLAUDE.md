# CLAUDE.md

Aryan Mehta's personal site. Its main readers are recruiters; it also holds courses, puzzles, bridge hands, game results and posts.
Astro 7 static site, published to GitHub Pages by `.github/workflows/deploy.yml` on push to `main`.

## Commands

- `npm run dev`: local server with drafts, samples and TODO notes visible.
- `npm run build`: must pass before any commit. Content schema errors (`src/content.config.ts`) and bad bridge deals stop the build with a message.
- Design review: `npm run build`, then `node .claude/skills/design-taste-frontend/scripts/look.mjs dist/index.html --root dist --kind site` (add `--quick` for other pages). Fix every finding it reports.

## Layout

- `src/site.config.ts`: name, links, email, photo path, menu, game definitions.
- Projects have a `group`: `personal` and `course` projects share one grid on `/projects/` (personal first; each card's band says "Personal project" or "Course project · <course>"), and `research` has its own section below. `course:` and `people:` (instructor or mentors) feed the card band and the facts box. `/fun/` holds only puzzles, bridge and games.
- `src/content/{projects,posts,puzzles,bridge}/*.md` and `src/data/{games,updates,courses}.yaml`: all content. The content skills in `.claude/skills/` describe each format. Update dates can be a day, a month or a year (`when` in `src/content.config.ts`).
- Bio: lead with game theory, multi-agent systems, and strategy and problem solving; machine learning and deep learning come second, and the soccer commentary research is mentioned but is not the headline.
- `src/data/cv.ts`: education, research, course projects and skills from Aryan's resume. The About and CV pages read it; the CV page also lists award updates and `highlight: true` courses.
- `src/lib/`: `bridge.ts` (PBN parsing, auction layout), `games.ts` (share-text parsing), `vix.ts` (chart data), `content.ts` (draft filter, date formatting), `rehype-reveal.mjs` (Hint/Solution/Answer headings become `<details class="reveal">` in puzzles and bridge; `!S !H !D !C` become suit symbols).
- `src/components/`: `Header` (menu; folds behind a button under 760px), `Footer` ("Get in touch" with email, LinkedIn and GitHub buttons, then the menu), `ProjectCard` (used by `/projects/`), `VixChart` and `VariantPlot` (volatility charts, currently unused), `Puzzle` (answer check, solved state in localStorage), `BridgeDeal`, `Updates` (boxed list on the home page), `Timeline` (every update on one centred vertical line, alternating sides, at the bottom of About), `DevNote` (dev-only TODO box).
- `src/styles/global.css`: colour tokens by role (`--paper`, `--sheet`, `--ink`, `--muted`, `--line`, `--shade`, `--on`, `--primary`, `--second`, `--third`), the outlined `.block` shape, `.btn` (with `.primary`, `.second`, `.third`), prose and list styles.
- `src/data/vix-replica.csv`: exported from the private NIFTY volatility engine repo (`reports/surface/vix_replica_variants.csv`, column `all_traded_roll2`). Never edit by hand.

## Rules

- **Never invent facts about Aryan**: roles, teammates, results, employers, awards, dates. Use only what is in the repos or what Aryan says; leave a `todo:` item or a `DevNote` for anything missing.
- The only contact details on the site are the email, LinkedIn and GitHub in `site.config.ts` (Aryan approved the IITH email). Never add a phone number.
- Never store or show course grades: the repo is public. Never put grades in `courses.yaml`. The CGPA (CV page only) and any semester GPA Aryan asks for (an award in `updates.yaml`) are the only marks on the site.
- `draft: true` / `sample: true` hide content from the live build (`src/lib/content.ts`). New posts start as drafts.
- Design (chosen by Aryan: "bold and playful", palette "Night"): dark navy squared paper (`--paper` #151936, `--sheet` #222851), near-black 3px outlines with offset block shadows, three bright fills with dark text on them (`--primary` orange #ff9a3c, `--second` mint #3ee6c4, `--third` lavender #b49bff), Fraunces Italic (soft, "wonky" variable serif, `--display`) for headings, names and titles; Archivo at normal width for body text, buttons and menus. Type is deliberately modest (Aryan asked for smaller text): body 16–17px, page titles at most about 52px; long text is never styled as a heading. Not the cream/yellow/pink/cyan of the site that inspired it. The home page is an intro plus announcements only. The About page is centred text: the heading "More about me" (headings reveal word by word, the staggered-word-reveal skill), a short intro, "What I like and what I’ve worked on" (ML and deep learning, game theory and multi-agent systems, strategy and problem solving, research), then "Updates and achievements" (`Timeline`): one vertical line down the middle, entries alternating sides, fading up on scroll. "Get in touch" lives in the footer of every page, not on About; projects, courses, blog and the fun pages each live on their own page. Keep it neat: sentence case, no eyebrow labels, uppercase mono tags, card trios, glows or numbered markers. Aryan is redesigning step by step: show screenshots and wait for feedback before moving to the next page.
- Headings: two lines at most at 320px. Copy: plain, specific, no slogans (see `.claude/skills/taste-copywriting`).
- Don't modify the upstream skills in `.claude/skills/` (Taste Skill, Anthropic's `frontend-design` and `theme-factory`, and Meng To's skills); they are copied unchanged from their repos.
- Commit messages: short and plain, e.g. `Add puzzle: Two heads in a row`.
