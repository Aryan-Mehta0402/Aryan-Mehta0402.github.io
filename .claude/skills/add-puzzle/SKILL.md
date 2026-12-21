---
name: add-puzzle
description: Add a puzzle to the site's /puzzles page from a problem statement (and optionally a hint, solution and answer). Use when the user pastes a puzzle, brainteaser or interview question to add to their collection.
---

# Add a puzzle

Each puzzle is one Markdown file in `src/content/puzzles/<slug>.md`. The slug is the address: `/puzzles/<slug>/`. Use short lowercase words joined by hyphens.

```markdown
---
title: Two heads in a row          # short, no question mark needed
added: 2026-12-21                  # today's date
difficulty: easy                   # easy | medium | hard
tags: [probability, expectation]   # reuse existing tags where possible (see other files)
answer: 6                          # optional; see below
source: Classic                    # optional: book, website, firm, "Classic"
---

The statement, in plain Markdown. Maths with $...$ and $$...$$ (KaTeX).

## Hint

A nudge, not the method.

## Solution

The full argument.
```

- Headings that start with **Hint**, **Solution** or **Answer** become closed "Show" blocks automatically. Use `## Hint 2` for a second hint. Keep the statement above them.
- `answer` turns on the answer box. Numbers and fractions are compared as numbers (within 0.1%), so give the exact value: `1/4`, `4.25`, `0.3118`. Text answers are compared ignoring case and punctuation; list alternatives with `|`, e.g. `don't spin|stay`. Leave it out when the answer is a proof or a strategy.
- If the user gives only the statement, write the hint and solution yourself, check every step and number (run a quick simulation for probability answers), and tell the user what you added so they can review it. Never invent a source.
- `draft: true` keeps it off the live site.

Finish with `npm run build` (it fails loudly on a bad frontmatter field), then commit with a message like `Add puzzle: Two heads in a row` and push if the user wants it live.
