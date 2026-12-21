---
name: log-game
description: Add daily game results (Connections, Wordle and similar) to the site's /games log. Use when the user pastes a game's share text or says how they did in today's puzzle.
---

# Log a game result

All results live in one file, `src/data/games.yaml`. Add a new entry at the top:

```yaml
- date: 2026-12-21          # the day it was played; default to today
  game: Connections         # name as the user says it
  number: 925               # optional puzzle number, if the share text has one
  result: |
    Connections
    Puzzle #925
    🟨🟨🟨🟨
    🟩🟦🟩🟩
    🟩🟩🟩🟩
    🟦🟦🟦🟦
    🟪🟪🟪🟪
  note: optional one-liner in the user's words
```

- Paste the share text exactly, keeping the emoji squares; indent it under `result: |`.
- Connections and Wordle get stats automatically (mistakes, guesses, streaks). Any other game is shown as pasted. To give a new game its own column on the page, add it to `games` in `src/site.config.ts` with `kind: plain` (stats for a new kind need a parser in `src/lib/games.ts`).
- Delete the two `sample: true` entries the first time real results are added.
- Several results on one day are fine: one entry each.

Run `npm run build`, then commit as `Games: <date>` and push if the user wants it live.
